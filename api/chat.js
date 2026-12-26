// Vercel Serverless Function: api/chat.js
const DEFAULT_MODEL = 'gemini-3.5-flash-lite';
const MAX_MESSAGE_LENGTH = 1000;
const MAX_HISTORY_ITEMS = 10;
const MAX_HISTORY_TEXT_LENGTH = 1000;
const REQUEST_TIMEOUT_MS = 15000;

const SYSTEM_PROMPT = `You are a helpful health assistant for CureByDiet, a healthcare platform.
Provide accurate, helpful general health information while always recommending users consult healthcare professionals for serious or persistent concerns.
For urgent symptoms (such as severe chest pain, trouble breathing, stroke signs, or heavy bleeding), advise seeking emergency medical care immediately.
Keep responses concise (2-4 sentences). Focus on:
- Symptom guidance and when to seek medical help
- General nutrition and diet advice
- Directing users to platform features (symptom checker, diet plans, appointments)
- Health education and prevention tips
Never provide specific medical diagnoses or replace professional medical advice.`;

function getAllowedOrigin(req) {
    const origin = req.headers?.origin;
    if (!origin) return null;

    const configured = (process.env.ALLOWED_ORIGINS || '')
        .split(',')
        .map(o => o.trim())
        .filter(Boolean);

    if (configured.includes(origin)) {
        return origin;
    }

    const host = req.headers?.['x-forwarded-host'] || req.headers?.host;
    if (host) {
        try {
            const originHost = new URL(origin).host;
            if (originHost === host) {
                return origin;
            }
        } catch {
            return null;
        }
    }

    return null;
}

function parseBody(req) {
    if (!req || req.body == null) return null;
    if (typeof req.body === 'object') return req.body;
    if (typeof req.body === 'string') {
        try {
            return JSON.parse(req.body);
        } catch {
            return null;
        }
    }
    return null;
}

function sanitizeHistory(rawHistory) {
    if (!Array.isArray(rawHistory)) return [];

    return rawHistory
        .slice(-MAX_HISTORY_ITEMS)
        .filter(item =>
            item &&
            (item.role === 'user' || item.role === 'model') &&
            typeof item.text === 'string' &&
            item.text.trim().length > 0
        )
        .map(item => ({
            role: item.role,
            parts: [{ text: item.text.trim().slice(0, MAX_HISTORY_TEXT_LENGTH) }]
        }));
}

export default async function handler(req, res) {
    const allowedOrigin = getAllowedOrigin(req);
    if (allowedOrigin) {
        res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
        res.setHeader('Vary', 'Origin');
    }
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed. Use POST.' });
    }

    const body = parseBody(req);
    if (!body || typeof body.message !== 'string') {
        return res.status(400).json({ error: 'Invalid request body. A text "message" field is required.' });
    }

    const message = body.message.trim();
    if (!message) {
        return res.status(400).json({ error: 'Message cannot be empty.' });
    }

    if (message.length > MAX_MESSAGE_LENGTH) {
        return res.status(400).json({ error: `Message is too long (maximum ${MAX_MESSAGE_LENGTH} characters).` });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        return res.status(500).json({
            error: 'AI assistant is not configured yet. Please set GEMINI_API_KEY on the server.'
        });
    }

    const model = process.env.GEMINI_MODEL || DEFAULT_MODEL;
    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;

    const history = sanitizeHistory(body.history);
    const contents = [
        ...history,
        { role: 'user', parts: [{ text: message }] }
    ];

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
        const response = await fetch(geminiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-goog-api-key': apiKey
            },
            signal: controller.signal,
            body: JSON.stringify({
                system_instruction: {
                    parts: [{ text: SYSTEM_PROMPT }]
                },
                contents,
                generationConfig: {
                    temperature: 0.5,
                    maxOutputTokens: 300
                }
            })
        });

        let data = null;
        try {
            data = await response.json();
        } catch {
            data = null;
        }

        if (!response.ok) {
            const upstreamMsg = data?.error?.message || `Upstream AI service returned status ${response.status}.`;
            console.error('Gemini API error:', response.status, upstreamMsg);
            if (response.status === 429) {
                return res.status(429).json({ error: 'AI service is temporarily busy. Please try again in a moment.' });
            }
            if (response.status === 401 || response.status === 403) {
                return res.status(502).json({ error: 'AI service authentication failed. Please check the server API key.' });
            }
            return res.status(502).json({ error: 'Unable to reach the AI service right now. Please try again later.' });
        }

        const candidate = data?.candidates?.[0];
        const parts = candidate?.content?.parts;
        const reply = Array.isArray(parts)
            ? parts.map(p => (typeof p?.text === 'string' ? p.text : '')).join('').trim()
            : '';

        if (!reply) {
            const blockReason = data?.promptFeedback?.blockReason || candidate?.finishReason;
            if (blockReason && blockReason !== 'STOP') {
                return res.status(200).json({
                    reply: "I can't respond to that specific request. Please ask a general health or nutrition question, or consult a healthcare professional."
                });
            }
            return res.status(502).json({ error: 'The AI service returned an empty response. Please try rephrasing.' });
        }

        return res.status(200).json({ reply });
    } catch (error) {
        if (error?.name === 'AbortError') {
            return res.status(504).json({ error: 'The AI request timed out. Please try again.' });
        }
        console.error('Chat handler error:', error?.message || error);
        return res.status(500).json({ error: 'Internal server error while processing your message.' });
    } finally {
        clearTimeout(timeoutId);
    }
}
