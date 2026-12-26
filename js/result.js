const URGENT_SYMPTOMS = new Set([
    'chest pain',
    'difficulty breathing',
    'shortness of breath',
    'blood in urine'
]);

function formatSymptomLabel(symptom) {
    return symptom
        .replace(/_|-/g, ' ')
        .replace(/\b\w/g, ch => ch.toUpperCase());
}

function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === 'string') el.textContent = text;
    return el;
}

function createTag(text, extraClass = '') {
    return createEl('span', extraClass ? `tag ${extraClass}` : 'tag', text);
}

document.addEventListener('DOMContentLoaded', () => {
    const resultsArea = document.getElementById('resultsArea');
    const userSymptomsDiv = document.querySelector('#userSymptoms .symptom-tags');
    const reportInfoDiv = document.getElementById('reportInfo');
    const printBtn = document.getElementById('printBtn');

    if (reportInfoDiv) {
        const now = new Date();
        const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
        const currentUser = localStorage.getItem('currentUser');

        reportInfoDiv.innerHTML = '';
        if (currentUser) {
            const patientP = document.createElement('p');
            patientP.appendChild(createEl('strong', '', 'Patient: '));
            patientP.appendChild(document.createTextNode(currentUser));
            reportInfoDiv.appendChild(patientP);
        }

        const dateP = document.createElement('p');
        dateP.appendChild(createEl('strong', '', 'Report Generated: '));
        dateP.appendChild(document.createTextNode(now.toLocaleString(undefined, options)));
        reportInfoDiv.appendChild(dateP);
    }

    if (printBtn) {
        printBtn.addEventListener('click', () => window.print());
    }

    if (!resultsArea) return;

    if (typeof diseaseDatabase === 'undefined' || typeof analyzeSymptoms !== 'function') {
        resultsArea.innerHTML = '';
        resultsArea.appendChild(
            createEl('p', 'error-box', 'Unable to load the condition database. Please refresh the page or contact support.')
        );
        return;
    }

    const params = new URLSearchParams(window.location.search);
    const symptomsQuery = params.get('symptoms') || '';
    const rawSymptoms = symptomsQuery.split(',');
    const selectedSymptoms = typeof normalizeSymptoms === 'function'
        ? normalizeSymptoms(rawSymptoms)
        : rawSymptoms.map(s => s.trim().toLowerCase()).filter(Boolean);

    if (selectedSymptoms.length === 0) {
        resultsArea.innerHTML = '';
        const err = createEl('div', 'error-box');
        err.appendChild(document.createTextNode('No valid symptoms were provided. '));
        const backLink = createEl('a', '', 'Go back and select your symptoms.');
        backLink.href = 'question.html';
        err.appendChild(backLink);
        resultsArea.appendChild(err);
        return;
    }

    if (userSymptomsDiv) {
        userSymptomsDiv.innerHTML = '';
        selectedSymptoms.forEach(symptom => {
            userSymptomsDiv.appendChild(createTag(formatSymptomLabel(symptom)));
        });
    }

    // Preserve selected symptoms when user clicks "Edit Symptoms"
    const editSymptomsBtn = document.getElementById('editSymptomsBtn');
    if (editSymptomsBtn) {
        editSymptomsBtn.href = `question.html?symptoms=${encodeURIComponent(selectedSymptoms.join(','))}`;
    }

    // Show urgent care alert if red-flag symptoms are present
    const urgentMatches = selectedSymptoms.filter(s => URGENT_SYMPTOMS.has(s));
    if (urgentMatches.length > 0) {
        const userSymptomsSection = document.getElementById('userSymptoms');
        if (userSymptomsSection && userSymptomsSection.parentNode) {
            const alertBox = createEl('div', 'urgent-alert');
            alertBox.setAttribute('role', 'alert');

            const icon = createEl('i', 'fas fa-exclamation-triangle');
            icon.setAttribute('aria-hidden', 'true');
            alertBox.appendChild(icon);

            const alertText = createEl('div', 'urgent-alert-text');
            alertText.appendChild(createEl('strong', '', 'Seek prompt medical evaluation: '));
            alertText.appendChild(document.createTextNode(
                `You selected ${urgentMatches.map(formatSymptomLabel).join(', ')}. If severe, sudden, or worsening, call emergency services (112) immediately.`
            ));
            alertBox.appendChild(alertText);

            userSymptomsSection.parentNode.insertBefore(alertBox, userSymptomsSection);
        }
    }

    const results = analyzeSymptoms(selectedSymptoms);
    resultsArea.innerHTML = '';

    if (results.length === 0) {
        const emptyBox = createEl(
            'div',
            'empty-results',
            'No conditions in our database matched your selected symptoms. Please consult a healthcare professional for a proper evaluation.'
        );
        resultsArea.appendChild(emptyBox);
        return;
    }

    const topResults = results.slice(0, 5);
    resultsArea.appendChild(createEl('h2', '', 'Top Potential Conditions'));
    resultsArea.appendChild(createEl(
        'p',
        'results-note',
        `Showing the top ${topResults.length} of ${results.length} matching conditions, ranked by weighted symptom relevance (specific symptoms carry more weight than common ones like fatigue).`
    ));

    topResults.forEach((disease, index) => {
        const card = createEl('article', 'disease-card');

        const header = createEl('div', 'card-header');
        const title = createEl('h3', '', `${index + 1}. ${disease.name}`);
        header.appendChild(title);

        const badges = createEl('div', 'match-badges');
        badges.appendChild(createEl('span', 'match-percentage', `${disease.matchPercentage}% Match`));
        badges.appendChild(createEl('span', 'match-ratio', `${disease.matchCount}/${disease.symptoms.length} symptoms`));
        header.appendChild(badges);
        card.appendChild(header);

        // Matching Symptoms
        const symSection = createEl('div', 'card-section');
        symSection.appendChild(createEl('h4', '', 'Symptom Breakdown'));

        const tagsWrap = createEl('div', 'symptom-tags');
        disease.matchingSymptoms.forEach(symptom => {
            tagsWrap.appendChild(createTag(formatSymptomLabel(symptom), 'tag-matched'));
        });
        disease.unmatchedSymptoms.forEach(symptom => {
            tagsWrap.appendChild(createTag(formatSymptomLabel(symptom), 'tag-unmatched'));
        });
        symSection.appendChild(tagsWrap);
        card.appendChild(symSection);

        // Diet Plan
        const dietSection = createEl('div', 'card-section diet-plan');
        dietSection.appendChild(createEl('h4', '', 'Dietary Recommendations'));

        const columns = createEl('div', 'diet-columns');

        const recCol = createEl('div', 'diet-column');
        recCol.appendChild(createEl('h5', 'rec-heading', 'Recommended'));
        const recList = document.createElement('ul');
        disease.dietPlan.recommended.forEach(item => {
            recList.appendChild(createEl('li', 'recommended', item));
        });
        recCol.appendChild(recList);

        const avoidCol = createEl('div', 'diet-column');
        avoidCol.appendChild(createEl('h5', 'avoid-heading', 'To Avoid'));
        const avoidList = document.createElement('ul');
        disease.dietPlan.avoid.forEach(item => {
            avoidList.appendChild(createEl('li', 'avoid', item));
        });
        avoidCol.appendChild(avoidList);

        columns.appendChild(recCol);
        columns.appendChild(avoidCol);
        dietSection.appendChild(columns);

        const mealTiming = createEl('p', 'meal-timing');
        mealTiming.appendChild(createEl('strong', '', 'Meal Timing: '));
        mealTiming.appendChild(document.createTextNode(disease.dietPlan.mealTiming));
        dietSection.appendChild(mealTiming);
        card.appendChild(dietSection);

        // Lifestyle
        const lifeSection = createEl('div', 'card-section');
        lifeSection.appendChild(createEl('h4', '', 'Lifestyle Recommendations'));
        const lifeList = document.createElement('ul');
        lifeList.className = 'lifestyle-list';
        disease.lifestyle.forEach(item => {
            lifeList.appendChild(createEl('li', '', item));
        });
        lifeSection.appendChild(lifeList);
        card.appendChild(lifeSection);

        // Card Actions
        const actions = createEl('div', 'card-actions');
        const dietLink = createEl('a', 'card-action-link', 'Open Full Diet Plan');
        dietLink.href = `dietplan.html?disease=${encodeURIComponent(disease.id)}`;
        const apptLink = createEl('a', 'card-action-link secondary', 'Book Consultation');
        apptLink.href = 'appointment.html';
        actions.appendChild(dietLink);
        actions.appendChild(apptLink);
        card.appendChild(actions);

        resultsArea.appendChild(card);
    });
});
