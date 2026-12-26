document.addEventListener('DOMContentLoaded', function () {
    const select = document.getElementById('diseaseSelect');
    const planTitle = document.getElementById('planTitle');
    const planSubtitle = document.getElementById('planSubtitle');
    const recommendedList = document.getElementById('recommendedList');
    const avoidList = document.getElementById('avoidList');
    const mealTimingText = document.getElementById('mealTimingText');
    const lifestyleList = document.getElementById('lifestyleList');

    if (!select || typeof diseaseDatabase === 'undefined') {
        if (planSubtitle) {
            planSubtitle.textContent = 'Unable to load diet plan database. Please refresh the page.';
        }
        return;
    }

    // Populate disease dropdown
    diseaseDatabase.diseases.forEach(d => {
        const option = document.createElement('option');
        option.value = String(d.id);
        option.textContent = d.name;
        select.appendChild(option);
    });

    // Function to load a specific disease's diet plan safely using DOM APIs
    function loadDietPlan(diseaseId) {
        const selectedDisease = diseaseDatabase.diseases.find(d => d.id === parseInt(diseaseId, 10));
        if (!selectedDisease) return;

        document.title = `${selectedDisease.name} Diet Plan | CureByDiet`;
        if (planTitle) {
            planTitle.textContent = `Your Personalized ${selectedDisease.name} Diet Plan`;
        }
        if (planSubtitle) {
            planSubtitle.textContent = `Clinical nutritional and lifestyle guidelines specifically tailored for managing ${selectedDisease.name}.`;
        }

        if (recommendedList) {
            recommendedList.innerHTML = '';
            selectedDisease.dietPlan.recommended.forEach(food => {
                const span = document.createElement('span');
                span.className = 'food-item';
                span.textContent = food;
                recommendedList.appendChild(span);
            });
        }

        if (avoidList) {
            avoidList.innerHTML = '';
            selectedDisease.dietPlan.avoid.forEach(food => {
                const span = document.createElement('span');
                span.className = 'food-item';
                span.style.backgroundColor = '#ffebee';
                span.style.color = '#c62828';
                span.textContent = food;
                avoidList.appendChild(span);
            });
        }

        if (mealTimingText) {
            mealTimingText.textContent = selectedDisease.dietPlan.mealTiming;
        }

        if (lifestyleList) {
            lifestyleList.innerHTML = '';
            selectedDisease.lifestyle.forEach(tip => {
                const li = document.createElement('li');
                li.textContent = tip;
                lifestyleList.appendChild(li);
            });
        }

        attachFoodItemAnimations();
    }

    function attachFoodItemAnimations() {
        const foodItems = document.querySelectorAll('.food-item');
        foodItems.forEach(item => {
            item.addEventListener('mouseenter', function () {
                this.style.transform = 'translateY(-3px)';
            });
            item.addEventListener('mouseleave', function () {
                this.style.transform = 'translateY(0)';
            });
        });
    }

    select.addEventListener('change', (e) => {
        loadDietPlan(e.target.value);
    });

    // Honor ?disease=<id> from symptom analysis report if valid
    const params = new URLSearchParams(window.location.search);
    const requestedId = parseInt(params.get('disease'), 10);
    const hasRequested = diseaseDatabase.diseases.some(d => d.id === requestedId);
    const initialId = hasRequested ? String(requestedId) : '1';

    select.value = initialId;
    loadDietPlan(initialId);

    // Subtle pulse animation for consultation button
    const consultationBtn = document.querySelector('.consultation-section .btn');
    if (consultationBtn) {
        setInterval(() => {
            consultationBtn.style.transform = 'translateY(-3px)';
            setTimeout(() => {
                consultationBtn.style.transform = 'translateY(0)';
            }, 300);
        }, 2500);
    }
});

// Print functionality
window.printDietPlan = function () {
    window.print();
};
