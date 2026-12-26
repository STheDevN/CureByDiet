# 🌱 CureByDiet

## 🚀 Project Overview
**CureByDiet** is a **healthcare web application** that helps users take a proactive approach to their well-being. It lets users select symptoms, ranks possible conditions using a weighted symptom-matching algorithm, and provides **personalized diet plans, lifestyle recommendations, preventive guidance, and an AI health assistant**. The platform also integrates **emergency service support** and appointment booking.

---

## ✨ Features

* 🩺 **Weighted Symptom Analyzer:** Searchable, categorized 35-symptom picker covering 45 conditions with urgent-care alerts for red-flag symptoms.
* 📊 **Ranked Top 5 Predictions:** Displays the top 5 matching conditions with a `% Match` score, `X/Y symptoms` ratio, and matched vs. unmatched symptom breakdown.
* 🥗 **Customized Diet Plans:** Recommended foods, foods to avoid, meal timing, and lifestyle guidance for all 45 conditions (deep-linked directly from symptom analysis results via `dietplan.html?disease=<id>`).
* 🤖 **AI Health Assistant Chatbot:** Multi-turn Gemini-powered assistant served securely through the `/api/chat` Vercel serverless function (`GEMINI_API_KEY` stays server-side).
* 🚑 **Emergency Support:** Quick link to emergency services (`112`) and an automatic alert banner for urgent symptoms (`chest pain`, `difficulty breathing`, `shortness of breath`, `blood in urine`).
* 👨‍⚕️ **Appointment Booking:** Integrated booking interface for healthcare professionals.
* 🛡️ **Security Hardening:** Safe DOM rendering (no raw `innerHTML` injection), input validation, origin-restricted CORS, and server-side API key management.

---

## 🧮 How the Symptom Analyzer Calculates Possible Diseases & `% Match`

The symptom matching logic lives in [`js/dataset.js`](js/dataset.js) (`normalizeSymptoms`, `buildSymptomWeights`, and `analyzeSymptoms`) and results rendering lives in [`js/result.js`](js/result.js).

### 1. Input Normalization
Selected symptoms from the URL (`?symptoms=...`) are cleaned by trimming whitespace, converting to lowercase, collapsing repeated spaces, removing empty entries, and deduplicating values.

### 2. Symptom Specificity Weighting (IDF)
Not all symptoms are equally diagnostic. Common symptoms like `fatigue` (listed in **39 of 45** diseases) should count less than specific symptoms like `dizziness` (**1 of 45**) or `headache` (**2 of 45**).

Each symptom $s$ is assigned an inverse-document-frequency (IDF) weight:

$$w(s) = \ln\!\left(\frac{N + 1}{\text{df}(s) + 1}\right) + 1$$

- $N = 45$ (total number of diseases in the database)
- $\text{df}(s)$ = number of diseases that list symptom $s$

### 3. Disease Coverage & User Coverage
For each disease with symptom set $D$, user selected set $U$, and matching set $M = U \cap D$ (diseases with zero matching symptoms are excluded):

- **Disease Coverage** ($C_d$) — how much of the disease's weighted symptom profile you matched:
  $$C_d = \frac{\sum_{s \in M} w(s)}{\sum_{s \in D} w(s)}$$

- **User Coverage** ($C_u$) — how much of your selected symptoms this disease explains:
  $$C_u = \frac{\sum_{s \in M} w(s)}{\sum_{s \in U} w(s)}$$

### 4. `% Match` Score (Weighted F1 Harmonic Mean)
Combining $C_d$ and $C_u$ prevents bias toward diseases with very few total symptoms and rewards conditions that both cover what you selected and are well-covered by your selection:

$$\text{\% Match} = \text{round}\!\left(\frac{2 \cdot C_d \cdot C_u}{C_d + C_u} \times 100,\; 1\right)$$

### 5. Ranking & Tie-Breaking
All matching diseases are sorted in the following order:
1. Highest **`% Match`** first
2. Highest raw matched symptom count (`matchCount`)
3. Alphabetical order by disease name (`A` → `Z`)

### 6. Why Only 5 Possible Diseases Are Shown
After sorting all matching conditions, the results page displays only the **top 5** (`results.slice(0, 5)`) to keep the report focused and easy to read. The subtitle above the cards also reports the total number of matching conditions found (e.g., *"Showing the top 5 of 18 matching conditions"*).

### Worked Example
Suppose a user selects: **`headache`**, **`nausea`**, **`dizziness`**.

| Symptom | Appears In ($\text{df}$) | Weight $w(s)$ |
| :--- | :---: | :---: |
| `dizziness` | 1 / 45 | ≈ 4.135 |
| `headache` | 2 / 45 | ≈ 3.730 |
| `nausea` | 15 / 45 | ≈ 2.056 |
| `fatigue` *(unselected, for comparison)* | 39 / 45 | ≈ 1.140 |

For **Migraine** (`headache`, `nausea`, `dizziness`, `fatigue`):
- Matching weight: $\approx 3.730 + 2.056 + 4.135 = 9.922$
- Total disease weight: $\approx 9.922 + 1.140 = 11.061$
- Total user weight: $\approx 9.922$
- Disease coverage: $C_d = 9.922 / 11.061 \approx 0.8970$
- User coverage: $C_u = 9.922 / 9.922 = 1.0000$
- **% Match:** $\frac{2 \times 0.8970 \times 1.0000}{0.8970 + 1.0000} \times 100 \approx \mathbf{94.6\%}$ (`3/4 symptoms`)

Resulting **Top 5** displayed:
1. **Migraine** — `94.6%` (`3/4 symptoms`)
2. **Chronic Sinusitis** — `32%` (`1/5 symptoms`)
3. **Gastritis** — `23.6%` (`1/4 symptoms`)
4. **Gallstones** — `22.1%` (`1/4 symptoms`)
5. **Peptic Ulcer** — `20.8%` (`1/5 symptoms`)

> **Medical Disclaimer:** `% Match` is a statistical similarity score against an educational dataset — **not** a medical probability or diagnosis. Always consult a qualified healthcare professional for medical advice.

---

## 🎯 Usage

1. **Register / Login** using the authentication system.
2. **Open the Symptom Analyzer** (`pages/question.html`), search or tap your symptoms, and click **Analyze Symptoms**.
3. **Review the Top 5 Potential Conditions** (`pages/result.html`) along with `% Match`, symptom breakdown, dietary guidance, and lifestyle tips.
4. **Open Full Diet Plan** for any suggested condition or **Print Report** (the chatbot and navigation automatically hide when printing).
5. **Use the AI Health Assistant** for general nutrition and symptom guidance.
6. **Access Emergency Services (`112`)** or **Book a Doctor Appointment** when needed.

---

## ⚙️ AI Chatbot Setup (Serverless Proxy)

The chatbot calls `POST /api/chat` ([`api/chat.js`](api/chat.js)), which reads the API key from the server environment so it is never exposed in browser code.

- **Production (Vercel):** Add `GEMINI_API_KEY` under **Project Settings → Environment Variables** and redeploy.
  - Optional: `GEMINI_MODEL` (defaults to `gemini-3.5-flash-lite`)
  - Optional: `ALLOWED_ORIGINS` (comma-separated list for cross-origin deployments; same-origin works automatically)
- **Local Development:** Create `.env.local` in the project root (git-ignored) with `GEMINI_API_KEY=your_key_here` and run `vercel dev`. Plain static servers do not execute `/api/chat`.

> Do **not** place real API keys in `config/api-keys.js`.

---

## 🌍 Future Enhancements

* 📱 **Mobile App Integration** (React Native / Flutter)
* 📊 **User Dashboard** with history of symptoms and consultations
* 🎁 **Reward System** for healthy lifestyle tracking
* ⌚ **Integration with Wearables** (smartwatches, fitness trackers)
* 🔐 **Backend Authentication & Database** (replacing client-side `localStorage` auth)

---

## 🛠️ Tech Stack Used

* **Frontend:** HTML, CSS, JavaScript
* **Backend / AI Proxy:** Node.js (Vercel Serverless Function) + Gemini API

---

## 🤝 Contribution Guidelines

* Fork the repo & create a new branch.
* Commit changes with clear messages.
* Submit a pull request for review.
