// API Configuration
// Do NOT put real API keys in this file — it is served publicly to every browser.
// Configure GEMINI_API_KEY in your server environment (e.g., Vercel Environment Variables or .env.local for `vercel dev`).
const API_KEYS = {
    GEMINI: ''
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = API_KEYS;
}
