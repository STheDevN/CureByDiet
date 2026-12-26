// AI Health Assistant Chatbot (backed by serverless /api/chat proxy)
const CHAT_API_URL = '/api/chat';
const MAX_HISTORY_TURNS = 10;
const MAX_MESSAGE_LENGTH = 1000;
const REQUEST_TIMEOUT_MS = 20000;

let conversationHistory = [];
let isSending = false;

function formatSafeText(container, rawText) {
    const text = String(rawText ?? '');
    const lines = text.split('\n');

    lines.forEach((line, lineIndex) => {
        if (lineIndex > 0) {
            container.appendChild(document.createElement('br'));
        }

        // Safely parse simple **bold** and *italic* without innerHTML
        const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
        let lastIndex = 0;
        let match;

        while ((match = tokenRegex.exec(line)) !== null) {
            if (match.index > lastIndex) {
                container.appendChild(document.createTextNode(line.slice(lastIndex, match.index)));
            }

            const token = match[0];
            if (token.startsWith('**') && token.endsWith('**')) {
                const strong = document.createElement('strong');
                strong.textContent = token.slice(2, -2);
                container.appendChild(strong);
            } else {
                const em = document.createElement('em');
                em.textContent = token.slice(1, -1);
                container.appendChild(em);
            }

            lastIndex = tokenRegex.lastIndex;
        }

        if (lastIndex < line.length) {
            container.appendChild(document.createTextNode(line.slice(lastIndex)));
        }
    });
}

function getFallbackHint(status, serverError) {
    if (status === 404 || status === 405) {
        return "The AI backend (/api/chat) isn't running on this server. To enable it locally, run `vercel dev` with `GEMINI_API_KEY` set, or use the Symptom Checker and Diet Plans pages.";
    }
    if (status === 500 && serverError && /GEMINI_API_KEY/i.test(serverError)) {
        return "The AI assistant isn't configured yet (missing `GEMINI_API_KEY` on the server). Meanwhile, feel free to use our Symptom Checker, Diet Plans, or Appointment booking.";
    }
    if (status === 429) {
        return serverError || 'The AI assistant is busy right now. Please try again in a moment.';
    }
    if (serverError) {
        return serverError;
    }
    return "I'm having trouble connecting right now. Please try again, or use our Symptom Checker, Diet Plans, or Contact page.";
}

async function getBotResponse(message, historySnapshot) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
        const response = await fetch(CHAT_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            signal: controller.signal,
            body: JSON.stringify({
                message,
                history: historySnapshot
            })
        });

        let data = null;
        try {
            data = await response.json();
        } catch {
            data = null;
        }

        if (!response.ok) {
            const serverError = data?.error || null;
            console.error(`Chat API error (${response.status}):`, serverError || response.statusText);
            return {
                ok: false,
                text: getFallbackHint(response.status, serverError)
            };
        }

        if (!data || typeof data.reply !== 'string' || !data.reply.trim()) {
            return {
                ok: false,
                text: 'I received an empty response. Please try asking your question again.'
            };
        }

        return { ok: true, text: data.reply.trim() };
    } catch (error) {
        if (error?.name === 'AbortError') {
            console.error('Chat API timeout');
            return {
                ok: false,
                text: 'The request timed out. Please check your connection and try again.'
            };
        }
        console.error('Chat API network error:', error);
        return {
            ok: false,
            text: getFallbackHint(0, null)
        };
    } finally {
        clearTimeout(timeoutId);
    }
}

function addMessage(message, { isUser = false, isThinking = false, isError = false } = {}) {
    const chatMessages = document.getElementById('chatMessages');
    if (!chatMessages) return null;

    const messageDiv = document.createElement('div');
    const classes = ['message', isUser ? 'user' : 'bot'];
    if (isThinking) classes.push('thinking');
    if (isError) classes.push('error');
    messageDiv.className = classes.join(' ');

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';

    if (!isUser) {
        const icon = document.createElement('i');
        icon.className = 'fas fa-robot';
        icon.setAttribute('aria-hidden', 'true');
        contentDiv.appendChild(icon);
    }

    const span = document.createElement('span');
    if (isThinking) {
        const spinner = document.createElement('i');
        spinner.className = 'fas fa-spinner fa-spin';
        spinner.setAttribute('aria-hidden', 'true');
        span.appendChild(spinner);
        span.appendChild(document.createTextNode(' ' + message));
    } else if (isUser) {
        span.textContent = message;
    } else {
        formatSafeText(span, message);
    }

    contentDiv.appendChild(span);
    messageDiv.appendChild(contentDiv);
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    return messageDiv;
}

function setSendingState(sending) {
    isSending = sending;
    const input = document.getElementById('chatInput');
    const sendBtn = document.querySelector('#chatbot .send-btn');

    if (input) {
        input.disabled = sending;
    }
    if (sendBtn) {
        sendBtn.disabled = sending;
    }
}

async function sendMessage() {
    if (isSending) return;

    const input = document.getElementById('chatInput');
    if (!input) return;

    const message = input.value.trim();
    if (!message) return;

    if (message.length > MAX_MESSAGE_LENGTH) {
        addMessage(`Please keep your message under ${MAX_MESSAGE_LENGTH} characters.`, { isError: true });
        return;
    }

    const historySnapshot = conversationHistory.slice(-MAX_HISTORY_TURNS);

    addMessage(message, { isUser: true });
    input.value = '';
    setSendingState(true);

    const thinkingEl = addMessage('Thinking...', { isThinking: true });

    try {
        const result = await getBotResponse(message, historySnapshot);
        if (thinkingEl && thinkingEl.parentNode) {
            thinkingEl.remove();
        }

        if (result.ok) {
            conversationHistory.push({ role: 'user', text: message });
            conversationHistory.push({ role: 'model', text: result.text });
            if (conversationHistory.length > MAX_HISTORY_TURNS) {
                conversationHistory = conversationHistory.slice(-MAX_HISTORY_TURNS);
            }
            addMessage(result.text);
        } else {
            addMessage(result.text, { isError: true });
        }
    } catch (error) {
        console.error('Unexpected chatbot error:', error);
        if (thinkingEl && thinkingEl.parentNode) {
            thinkingEl.remove();
        }
        addMessage("Sorry, something went wrong. Please try again.", { isError: true });
    } finally {
        setSendingState(false);
        if (document.getElementById('chatbot')?.classList.contains('open')) {
            input.focus();
        }
    }
}

function clearChat() {
    if (isSending) return;
    conversationHistory = [];
    const chatMessages = document.getElementById('chatMessages');
    if (!chatMessages) return;
    chatMessages.innerHTML = '';
    addMessage("Chat cleared! How can I help you today?");
}

function toggleChat() {
    const chatbot = document.getElementById('chatbot');
    if (!chatbot) return;

    const isOpen = chatbot.classList.toggle('open');
    const toggleBtn = document.querySelector('.chat-toggle');
    if (toggleBtn) {
        toggleBtn.setAttribute('aria-expanded', String(isOpen));
    }

    if (isOpen) {
        const input = document.getElementById('chatInput');
        if (input) {
            setTimeout(() => input.focus(), 150);
        }
    }
}

function enhanceChatbotUI() {
    const chatbot = document.getElementById('chatbot');
    if (!chatbot) return;

    const header = chatbot.querySelector('.chat-header');
    const closeBtn = chatbot.querySelector('.close-chat');
    if (header && closeBtn && !header.querySelector('.clear-chat')) {
        const actions = document.createElement('div');
        actions.className = 'chat-header-actions';

        const clearBtn = document.createElement('button');
        clearBtn.type = 'button';
        clearBtn.className = 'clear-chat';
        clearBtn.title = 'Clear conversation';
        clearBtn.setAttribute('aria-label', 'Clear conversation');
        const trashIcon = document.createElement('i');
        trashIcon.className = 'fas fa-trash-alt';
        trashIcon.setAttribute('aria-hidden', 'true');
        clearBtn.appendChild(trashIcon);
        clearBtn.addEventListener('click', clearChat);

        closeBtn.setAttribute('aria-label', 'Close chat');
        actions.appendChild(clearBtn);
        header.insertBefore(actions, closeBtn);
        actions.appendChild(closeBtn);
    }

    const input = document.getElementById('chatInput');
    if (input) {
        input.setAttribute('maxlength', String(MAX_MESSAGE_LENGTH));
        input.removeAttribute('onkeypress');
        input.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault();
                sendMessage();
            }
        });
    }

    const toggleBtn = document.querySelector('.chat-toggle');
    if (toggleBtn) {
        toggleBtn.setAttribute('aria-label', 'Open health assistant chat');
        toggleBtn.setAttribute('aria-expanded', 'false');
    }

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && chatbot.classList.contains('open')) {
            toggleChat();
        }
    });
}

// Initialize chatbot
document.addEventListener('DOMContentLoaded', function () {
    if (document.getElementById('chatbot')) {
        enhanceChatbotUI();
        setTimeout(() => {
            const chatMessages = document.getElementById('chatMessages');
            if (chatMessages && chatMessages.children.length === 0) {
                addMessage("Hello! I'm your CureByDiet assistant. How can I help you today?");
            }
        }, 400);
    }
});
