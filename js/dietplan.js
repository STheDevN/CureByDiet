document.addEventListener('DOMContentLoaded', function() {
    const select = document.getElementById('diseaseSelect');
    const planTitle = document.getElementById('planTitle');
    const planSubtitle = document.getElementById('planSubtitle');
    const recommendedList = document.getElementById('recommendedList');
    const avoidList = document.getElementById('avoidList');
    const mealTimingText = document.getElementById('mealTimingText');
    const lifestyleList = document.getElementById('lifestyleList');

    // Populate disease dropdown
    diseaseDatabase.diseases.forEach(d => {
        const option = document.createElement('option');
        option.value = d.id;
        option.textContent = d.name;
        select.appendChild(option);
    });

    // Function to load a specific disease's diet plan
    function loadDietPlan(diseaseId) {
        const selectedDisease = diseaseDatabase.diseases.find(d => d.id === parseInt(diseaseId));
        if (!selectedDisease) return;

        // Update titles
        planTitle.textContent = `Your Personalized ${selectedDisease.name} Diet Plan`;
        planSubtitle.textContent = `Clinical nutritional and lifestyle guidelines specifically tailored for managing ${selectedDisease.name}.`;

        // Render Recommended Foods
        recommendedList.innerHTML = selectedDisease.dietPlan.recommended
            .map(food => `<span class="food-item">${food}</span>`)
            .join('');

        // Render Avoid Foods
        avoidList.innerHTML = selectedDisease.dietPlan.avoid
            .map(food => `<span class="food-item" style="background-color: #ffebee; color: #c62828;">${food}</span>`)
            .join('');

        // Render Meal Timing
        mealTimingText.textContent = selectedDisease.dietPlan.mealTiming;

        // Render Lifestyle Tips
        lifestyleList.innerHTML = selectedDisease.lifestyle
            .map(tip => `<li>${tip}</li>`)
            .join('');

        // Re-attach animations to food items
        attachFoodItemAnimations();
    }

    // Attach food item hover animations
    function attachFoodItemAnimations() {
        const foodItems = document.querySelectorAll('.food-item');
        foodItems.forEach(item => {
            item.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-3px)';
            });
            item.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        });
    }

    // Listen for dropdown changes
    select.addEventListener('change', (e) => {
        loadDietPlan(e.target.value);
    });

    // Load Default Plan (Type 2 Diabetes, id = 1)
    select.value = "1";
    loadDietPlan("1");

    // Pulse animation for consultation button
    const consultationBtn = document.querySelector('.btn');
    if (consultationBtn) {
        setInterval(() => {
            consultationBtn.style.transform = 'translateY(-3px)';
            setTimeout(() => {
                consultationBtn.style.transform = 'translateY(0)';
            }, 300);
        }, 2000);
    }
});

// Print functionality
window.printDietPlan = function() {
    window.print();
};