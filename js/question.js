const SYMPTOM_CATEGORIES = [
    {
        title: 'General',
        icon: 'fa-thermometer-half',
        items: [
            { value: 'fatigue', label: 'Fatigue' },
            { value: 'fever', label: 'Fever' },
            { value: 'night sweats', label: 'Night Sweats' },
            { value: 'loss of appetite', label: 'Loss of Appetite' },
            { value: 'unexplained weight loss', label: 'Unexplained Weight Loss' },
            { value: 'unexplained weight gain', label: 'Unexplained Weight Gain' }
        ]
    },
    {
        title: 'Heart & Chest',
        icon: 'fa-heartbeat',
        items: [
            { value: 'chest pain', label: 'Chest Pain' },
            { value: 'shortness of breath', label: 'Shortness of Breath' },
            { value: 'irregular heartbeat', label: 'Irregular Heartbeat' },
            { value: 'swelling in ankles or legs', label: 'Swelling in Ankles or Legs' }
        ]
    },
    {
        title: 'Respiratory',
        icon: 'fa-lungs',
        items: [
            { value: 'persistent cough', label: 'Persistent Cough' },
            { value: 'dry cough', label: 'Dry Cough' },
            { value: 'productive cough', label: 'Productive Cough' },
            { value: 'wheezing', label: 'Wheezing' },
            { value: 'difficulty breathing', label: 'Difficulty Breathing' }
        ]
    },
    {
        title: 'Digestive',
        icon: 'fa-utensils',
        items: [
            { value: 'nausea', label: 'Nausea' },
            { value: 'diarrhea', label: 'Diarrhea' },
            { value: 'constipation', label: 'Constipation' },
            { value: 'abdominal pain', label: 'Abdominal Pain' }
        ]
    },
    {
        title: 'Urinary',
        icon: 'fa-tint',
        items: [
            { value: 'frequent urination', label: 'Frequent Urination' },
            { value: 'painful urination', label: 'Painful Urination' },
            { value: 'blood in urine', label: 'Blood in Urine' },
            { value: 'dark urine', label: 'Dark Urine' }
        ]
    },
    {
        title: 'Musculoskeletal & Skin',
        icon: 'fa-bone',
        items: [
            { value: 'joint pain', label: 'Joint Pain' },
            { value: 'bone pain', label: 'Bone Pain' },
            { value: 'back pain', label: 'Back Pain' },
            { value: 'loss of height', label: 'Loss of Height' },
            { value: 'skin rash', label: 'Skin Rash' }
        ]
    },
    {
        title: 'Mental Health & Neurological',
        icon: 'fa-brain',
        items: [
            { value: 'headache', label: 'Headache' },
            { value: 'dizziness', label: 'Dizziness' },
            { value: 'anxiety', label: 'Anxiety' },
            { value: 'depression', label: 'Depression' },
            { value: 'mood swings', label: 'Mood Swings' }
        ]
    },
    {
        title: 'Lifestyle & Risk Factors',
        icon: 'fa-smoking',
        items: [
            { value: 'tobacco use', label: 'Tobacco Use' },
            { value: 'alcohol consumption', label: 'Alcohol Consumption' }
        ]
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('symptomForm');
    const categoriesContainer = document.getElementById('symptomCategories');
    const searchInput = document.getElementById('symptomSearch');
    const noSearchResults = document.getElementById('noSearchResults');
    const selectedTagsContainer = document.getElementById('selectedTagsContainer');
    const selectedCountBadge = document.getElementById('selectedCountBadge');
    const formError = document.getElementById('formError');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const clearBtn = document.getElementById('clearBtn');
    const loadingSpinner = document.getElementById('loadingSpinner');

    if (!form || !categoriesContainer || !selectedTagsContainer || !analyzeBtn || !clearBtn) {
        return;
    }

    const selectedSymptoms = new Set();
    const labelMap = new Map();
    const chipMap = new Map();

    function showError(msg) {
        if (!formError) return;
        formError.textContent = msg;
        formError.style.display = 'block';
    }

    function clearError() {
        if (!formError) return;
        formError.textContent = '';
        formError.style.display = 'none';
    }

    function updateSelectedUI() {
        const count = selectedSymptoms.size;
        if (selectedCountBadge) {
            selectedCountBadge.textContent = `${count} selected`;
            selectedCountBadge.classList.toggle('has-selection', count > 0);
        }

        selectedTagsContainer.innerHTML = '';
        if (count === 0) {
            const hint = document.createElement('span');
            hint.className = 'empty-hint';
            hint.textContent = 'None selected yet. Tap symptoms below to begin.';
            selectedTagsContainer.appendChild(hint);
            return;
        }

        selectedSymptoms.forEach(value => {
            const pill = document.createElement('span');
            pill.className = 'selected-pill';
            pill.appendChild(document.createTextNode(labelMap.get(value) || value));

            const removeBtn = document.createElement('button');
            removeBtn.type = 'button';
            removeBtn.className = 'pill-remove';
            removeBtn.setAttribute('aria-label', `Remove ${labelMap.get(value) || value}`);
            removeBtn.textContent = '×';
            removeBtn.addEventListener('click', () => {
                toggleSymptom(value);
            });

            pill.appendChild(removeBtn);
            selectedTagsContainer.appendChild(pill);
        });
    }

    function toggleSymptom(value) {
        const chip = chipMap.get(value);
        if (selectedSymptoms.has(value)) {
            selectedSymptoms.delete(value);
            if (chip) {
                chip.classList.remove('active');
                chip.setAttribute('aria-pressed', 'false');
            }
        } else {
            selectedSymptoms.add(value);
            if (chip) {
                chip.classList.add('active');
                chip.setAttribute('aria-pressed', 'true');
            }
            clearError();
        }
        updateSelectedUI();
    }

    function renderCategories() {
        categoriesContainer.innerHTML = '';

        SYMPTOM_CATEGORIES.forEach(category => {
            const section = document.createElement('section');
            section.className = 'category-card';

            const heading = document.createElement('h2');
            heading.className = 'category-title';
            const icon = document.createElement('i');
            icon.className = `fas ${category.icon}`;
            icon.setAttribute('aria-hidden', 'true');
            heading.appendChild(icon);
            heading.appendChild(document.createTextNode(' ' + category.title));
            section.appendChild(heading);

            const chipGrid = document.createElement('div');
            chipGrid.className = 'chip-grid';

            category.items.forEach(item => {
                labelMap.set(item.value, item.label);

                const chip = document.createElement('button');
                chip.type = 'button';
                chip.className = 'symptom-chip';
                chip.dataset.value = item.value;
                chip.dataset.search = `${item.label} ${item.value} ${category.title}`.toLowerCase();
                chip.setAttribute('aria-pressed', 'false');
                chip.textContent = item.label;

                chip.addEventListener('click', () => toggleSymptom(item.value));

                chipMap.set(item.value, chip);
                chipGrid.appendChild(chip);
            });

            section.appendChild(chipGrid);
            categoriesContainer.appendChild(section);
        });
    }

    function filterSymptoms() {
        const query = (searchInput?.value || '').trim().toLowerCase();
        let anyVisible = false;

        categoriesContainer.querySelectorAll('.category-card').forEach(card => {
            let cardHasMatch = false;
            card.querySelectorAll('.symptom-chip').forEach(chip => {
                const matches = !query || chip.dataset.search.includes(query);
                chip.style.display = matches ? '' : 'none';
                if (matches) cardHasMatch = true;
            });
            card.style.display = cardHasMatch ? '' : 'none';
            if (cardHasMatch) anyVisible = true;
        });

        if (noSearchResults) {
            noSearchResults.style.display = anyVisible ? 'none' : 'block';
        }
    }

    renderCategories();

    if (searchInput) {
        searchInput.addEventListener('input', filterSymptoms);
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        if (selectedSymptoms.size === 0) {
            showError('Please select at least one symptom before analyzing.');
            return;
        }

        clearError();
        analyzeBtn.disabled = true;
        if (loadingSpinner) {
            loadingSpinner.style.display = 'block';
        }

        const queryString = encodeURIComponent(Array.from(selectedSymptoms).join(','));
        window.location.href = `result.html?symptoms=${queryString}`;
    });

    clearBtn.addEventListener('click', () => {
        selectedSymptoms.clear();
        chipMap.forEach(chip => {
            chip.classList.remove('active');
            chip.setAttribute('aria-pressed', 'false');
        });
        if (searchInput) {
            searchInput.value = '';
            filterSymptoms();
        }
        clearError();
        updateSelectedUI();
    });

    // Reset loading state if user navigates back via browser cache (bfcache)
    window.addEventListener('pageshow', () => {
        analyzeBtn.disabled = false;
        if (loadingSpinner) {
            loadingSpinner.style.display = 'none';
        }
    });
});
