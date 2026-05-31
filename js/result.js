document.addEventListener('DOMContentLoaded', () => {
    const resultsArea = document.getElementById('resultsArea');
    const userSymptomsDiv = document.querySelector('#userSymptoms .symptom-tags');
    const reportInfoDiv = document.getElementById('reportInfo');
    const printBtn = document.getElementById('printBtn');

    // --- NEW: Add Report Generation Date & Time ---
    const now = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    const currentUser = localStorage.getItem('currentUser');
    const userInfo = currentUser ? `<p><strong>Patient:</strong> ${currentUser}</p>` : '';
    reportInfoDiv.innerHTML = `${userInfo}<p><strong>Report Generated:</strong> ${now.toLocaleString(undefined, options)}</p>`;

    // --- NEW: Add Print Button Functionality ---
    printBtn.addEventListener('click', () => {
        window.print();
    });

    // 1. Get symptoms from the URL
    const params = new URLSearchParams(window.location.search);
    const symptomsQuery = params.get('symptoms');
    
    if (!symptomsQuery) {
        resultsArea.innerHTML = `<p class="error">No symptoms were provided. Please go back and select your symptoms.</p>`;
        return;
    }

    const selectedSymptoms = symptomsQuery.split(',');

    // Display the user's selected symptoms as tags
    userSymptomsDiv.innerHTML = selectedSymptoms.map(symptom => `<span class="tag">${symptom.replace(/_|-/g, ' ')}</span>`).join('');

    // 2. Analyze Symptoms Function
    function analyzeSymptoms(symptoms) {
        const matchedDiseases = [];
        diseaseDatabase.diseases.forEach(disease => {
            const matchCount = disease.symptoms.filter(s => symptoms.includes(s)).length;
            if (matchCount > 0) {
                const matchPercentage = (matchCount / disease.symptoms.length) * 100;
                matchedDiseases.push({ ...disease, matchCount, matchPercentage: parseFloat(matchPercentage.toFixed(1)) });
            }
        });
        return matchedDiseases.sort((a, b) => b.matchPercentage - a.matchPercentage);
    }

    // 3. Perform analysis and get results
    const results = analyzeSymptoms(selectedSymptoms);

    // 4. Generate and display the report
    if (results.length === 0) {
        resultsArea.innerHTML = `<p>No potential conditions matched your selected symptoms. This may indicate a less common issue or a combination of symptoms not in our database. Please consult a doctor for a proper diagnosis.</p>`;
        return;
    }

    // Display the top 3-5 results for clarity
    const topResults = results.slice(0, 3);
    let reportHTML = '<h2>Top Potential Conditions</h2>';

    topResults.forEach(disease => {
        // Find which of the user's symptoms match this disease
        const matchingUserSymptoms = disease.symptoms.filter(s => selectedSymptoms.includes(s));

        reportHTML += `
            <div class="disease-card">
                <h3>${disease.name} <span class="match-percentage">(${disease.matchPercentage}% Match)</span></h3>
                
                <div class="card-section">
                    <h4>Matching Symptoms from Your Selection</h4>
                    <div class="symptom-tags">
                        ${matchingUserSymptoms.map(symptom => `<span class="tag tag-matched">${symptom.replace(/_|-/g, ' ')}</span>`).join('')}
                    </div>
                </div>

                <div class="card-section diet-plan">
                    <h4>Dietary Recommendations</h4>
                    <div class="diet-columns">
                        <div class="diet-column">
                            <h5><i class="icon-rec">✔️</i> Recommended</h5>
                            <ul>
                                ${disease.dietPlan.recommended.map(item => `<li class="recommended">${item}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="diet-column">
                            <h5><i class="icon-avoid">❌</i> To Avoid</h5>
                            <ul>
                                ${disease.dietPlan.avoid.map(item => `<li class="avoid">${item}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                    <p class="meal-timing"><strong>Meal Timing:</strong> ${disease.dietPlan.mealTiming}</p>
                </div>

                <div class="card-section">
                    <h4>Lifestyle Recommendations</h4>
                    <ul>
                        ${disease.lifestyle.map(item => `<li>${item}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `;
    });

    resultsArea.innerHTML = reportHTML;
});