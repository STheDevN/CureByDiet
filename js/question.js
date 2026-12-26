const SYMPTOM_CATEGORIES = [
    {
        id: 'general',
        title: 'General',
        shortTitle: 'General',
        icon: 'fa-thermometer-half',
        items: [
            { value: 'fatigue', label: 'Fatigue', desc: 'Persistent tiredness or low energy', aliases: ['tired', 'exhausted', 'weak', 'weakness', 'sleepy', 'low energy', 'drained', 'lethargy'] },
            { value: 'fever', label: 'Fever', desc: 'Elevated body temperature or chills', aliases: ['temperature', 'hot', 'chills', 'pyrexia', 'feverish', 'high temp'] },
            { value: 'night sweats', label: 'Night Sweats', desc: 'Heavy sweating during sleep', aliases: ['sweating', 'sweats', 'drenching sweat', 'hot flashes at night'] },
            { value: 'loss of appetite', label: 'Loss of Appetite', desc: 'Reduced desire to eat', aliases: ['no appetite', 'not hungry', 'anorexia', 'poor appetite', 'dont want to eat'] },
            { value: 'unexplained weight loss', label: 'Unexplained Weight Loss', desc: 'Losing weight without trying', aliases: ['losing weight', 'weight drop', 'thinning', 'slim'] },
            { value: 'unexplained weight gain', label: 'Unexplained Weight Gain', desc: 'Gaining weight without diet changes', aliases: ['gaining weight', 'weight increase', 'bloated weight', 'heavier'] }
        ]
    },
    {
        id: 'cardiac',
        title: 'Heart & Chest',
        shortTitle: 'Heart & Chest',
        icon: 'fa-heartbeat',
        items: [
            { value: 'chest pain', label: 'Chest Pain', desc: 'Pressure, tightness, or soreness in chest', urgent: true, aliases: ['chest tightness', 'heart pain', 'chest pressure', 'angina', 'chest ache'] },
            { value: 'shortness of breath', label: 'Shortness of Breath', desc: 'Feeling winded or out of breath', urgent: true, aliases: ['breathless', 'cant breathe', 'out of breath', 'sob', 'winded', 'dyspnea'] },
            { value: 'irregular heartbeat', label: 'Irregular Heartbeat', desc: 'Skipping, fluttering, or racing heart', aliases: ['palpitations', 'racing heart', 'fast heart', 'heart flutter', 'arrhythmia', 'pounding heart'] },
            { value: 'swelling in ankles or legs', label: 'Swelling in Ankles or Legs', desc: 'Fluid buildup in lower limbs', aliases: ['swollen legs', 'swollen ankles', 'swollen feet', 'edema', 'puffy feet'] }
        ]
    },
    {
        id: 'respiratory',
        title: 'Respiratory',
        shortTitle: 'Respiratory',
        icon: 'fa-lungs',
        items: [
            { value: 'persistent cough', label: 'Persistent Cough', desc: 'Ongoing cough lasting weeks', aliases: ['chronic cough', 'long cough', 'wont stop coughing', 'coughing'] },
            { value: 'dry cough', label: 'Dry Cough', desc: 'Tickly cough with little or no mucus', aliases: ['hacking cough', 'tickle cough', 'no mucus cough', 'cough'] },
            { value: 'productive cough', label: 'Productive Cough', desc: 'Cough bringing up phlegm or mucus', aliases: ['wet cough', 'mucus', 'phlegm', 'sputum', 'chesty cough'] },
            { value: 'wheezing', label: 'Wheezing', desc: 'Whistling sound when breathing', aliases: ['whistling breath', 'noisy breathing', 'raspy breath'] },
            { value: 'difficulty breathing', label: 'Difficulty Breathing', desc: 'Labored or hard breathing', urgent: true, aliases: ['hard to breathe', 'trouble breathing', 'gasping', 'suffocating', 'breathing problem'] }
        ]
    },
    {
        id: 'digestive',
        title: 'Digestive',
        shortTitle: 'Digestive',
        icon: 'fa-utensils',
        items: [
            { value: 'nausea', label: 'Nausea', desc: 'Queasy stomach or urge to vomit', aliases: ['vomiting', 'throwing up', 'queasy', 'sick to stomach', 'feel sick'] },
            { value: 'diarrhea', label: 'Diarrhea', desc: 'Frequent loose or watery stools', aliases: ['loose motion', 'loose stools', 'watery stool', 'runny stomach', 'stomach bug'] },
            { value: 'constipation', label: 'Constipation', desc: 'Hard or infrequent bowel movements', aliases: ['hard stool', 'cant poop', 'blocked bowel', 'irregular bowel'] },
            { value: 'abdominal pain', label: 'Abdominal Pain', desc: 'Stomach ache, cramps, or belly pain', aliases: ['stomach pain', 'stomach ache', 'belly pain', 'tummy ache', 'cramps', 'gut pain', 'gas pain'] }
        ]
    },
    {
        id: 'urinary',
        title: 'Urinary',
        shortTitle: 'Urinary',
        icon: 'fa-tint',
        items: [
            { value: 'frequent urination', label: 'Frequent Urination', desc: 'Needing to urinate more often', aliases: ['peeing a lot', 'pee often', 'frequent pee', 'urgency', 'toilet often', 'polyuria'] },
            { value: 'painful urination', label: 'Painful Urination', desc: 'Burning or stinging when urinating', aliases: ['burning pee', 'burn when peeing', 'stinging pee', 'uti', 'dysuria', 'pain peeing'] },
            { value: 'blood in urine', label: 'Blood in Urine', desc: 'Pink, red, or cola-tinted urine', urgent: true, aliases: ['red pee', 'bloody urine', 'hematuria', 'pink urine'] },
            { value: 'dark urine', label: 'Dark Urine', desc: 'Unusually brown or tea-colored urine', aliases: ['brown urine', 'tea colored pee', 'dark yellow pee', 'amber urine'] }
        ]
    },
    {
        id: 'musculoskeletal',
        title: 'Musculoskeletal & Skin',
        shortTitle: 'Bones & Skin',
        icon: 'fa-bone',
        items: [
            { value: 'joint pain', label: 'Joint Pain', desc: 'Stiff, swollen, or aching joints', aliases: ['arthritis', 'knee pain', 'aching joints', 'stiff joints', 'finger pain'] },
            { value: 'bone pain', label: 'Bone Pain', desc: 'Deep ache or tenderness in bones', aliases: ['sore bones', 'weak bones', 'fragile bones', 'bone ache'] },
            { value: 'back pain', label: 'Back Pain', desc: 'Upper or lower back discomfort', aliases: ['lower back', 'spine pain', 'backache', 'lumbar pain'] },
            { value: 'loss of height', label: 'Loss of Height', desc: 'Gradual shortening or stooped posture', aliases: ['shorter', 'stooped posture', 'hunched back', 'shrinking'] },
            { value: 'skin rash', label: 'Skin Rash', desc: 'Red, scaly, or irritated patches', aliases: ['rash', 'itchy skin', 'red patches', 'scaly skin', 'hives', 'plaques', 'eczema'] }
        ]
    },
    {
        id: 'neuro',
        title: 'Mental Health & Neurological',
        shortTitle: 'Mental & Neuro',
        icon: 'fa-brain',
        items: [
            { value: 'headache', label: 'Headache', desc: 'Throbbing, pressure, or head pain', aliases: ['head pain', 'migraine', 'throbbing head', 'sinus pressure', 'temples hurt'] },
            { value: 'dizziness', label: 'Dizziness', desc: 'Lightheadedness or spinning feeling', aliases: ['dizzy', 'vertigo', 'lightheaded', 'spinning', 'faint', 'unsteady'] },
            { value: 'anxiety', label: 'Anxiety', desc: 'Excessive worry, tension, or panic', aliases: ['anxious', 'nervous', 'panic', 'worried', 'stressed', 'restless'] },
            { value: 'depression', label: 'Depression', desc: 'Persistent low mood or hopelessness', aliases: ['sad', 'low mood', 'depressed', 'hopeless', 'down', 'unmotivated'] },
            { value: 'mood swings', label: 'Mood Swings', desc: 'Rapid or intense emotional shifts', aliases: ['irritable', 'emotional', 'mood changes', 'angry outbursts', 'up and down'] }
        ]
    },
    {
        id: 'lifestyle',
        title: 'Lifestyle & Risk Factors',
        shortTitle: 'Risk Factors',
        icon: 'fa-smoking',
        items: [
            { value: 'tobacco use', label: 'Tobacco Use', desc: 'Current or past smoking/vaping', aliases: ['smoking', 'smoke', 'cigarette', 'vaping', 'nicotine', 'smoker'] },
            { value: 'alcohol consumption', label: 'Alcohol Consumption', desc: 'Regular or heavy alcohol intake', aliases: ['drinking', 'alcohol', 'liquor', 'beer', 'wine', 'heavy drinker'] }
        ]
    }
];

const QUICK_PRESETS = [
    { label: 'Cold & Cough', icon: 'fa-head-side-cough', symptoms: ['persistent cough', 'dry cough', 'fever', 'fatigue'] },
    { label: 'Digestive Upset', icon: 'fa-utensils', symptoms: ['abdominal pain', 'nausea', 'diarrhea', 'loss of appetite'] },
    { label: 'Headache & Dizzy', icon: 'fa-brain', symptoms: ['headache', 'nausea', 'dizziness', 'fatigue'] },
    { label: 'Heart & Breath', icon: 'fa-heartbeat', symptoms: ['chest pain', 'shortness of breath', 'irregular heartbeat'] },
    { label: 'Urinary Issue', icon: 'fa-tint', symptoms: ['frequent urination', 'painful urination', 'abdominal pain'] }
];

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('symptomForm');
    const categoriesContainer = document.getElementById('symptomCategories');
    const categoryTabs = document.getElementById('categoryTabs');
    const presetButtons = document.getElementById('presetButtons');
    const searchInput = document.getElementById('symptomSearch');
    const clearSearchBtn = document.getElementById('clearSearchBtn');
    const resetSearchBtn = document.getElementById('resetSearchBtn');
    const searchTip = document.getElementById('searchTip');
    const noSearchResults = document.getElementById('noSearchResults');
    const selectedTagsContainer = document.getElementById('selectedTagsContainer');
    const selectedCountBadge = document.getElementById('selectedCountBadge');
    const clearBtnTop = document.getElementById('clearBtnTop');
    const urgentInlineBanner = document.getElementById('urgentInlineBanner');
    const urgentInlineText = document.getElementById('urgentInlineText');
    const formError = document.getElementById('formError');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const clearBtn = document.getElementById('clearBtn');
    const livePreviewTitle = document.getElementById('livePreviewTitle');
    const livePreviewSub = document.getElementById('livePreviewSub');
    const loadingSpinner = document.getElementById('loadingSpinner');

    if (!form || !categoriesContainer || !selectedTagsContainer || !analyzeBtn || !clearBtn) {
        return;
    }

    const selectedSymptoms = new Set();
    const itemMap = new Map();
    const chipMap = new Map();
    const tabCountMap = new Map();
    const categoryCardMap = new Map();
    const categoryItemsMap = new Map();
    let activeCategory = 'all';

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

    function updateTabCounts() {
        if (tabCountMap.has('all')) {
            const allBadge = tabCountMap.get('all');
            allBadge.textContent = String(selectedSymptoms.size);
            allBadge.style.display = selectedSymptoms.size > 0 ? 'inline-flex' : 'none';
        }

        SYMPTOM_CATEGORIES.forEach(category => {
            const count = category.items.reduce((acc, item) => acc + (selectedSymptoms.has(item.value) ? 1 : 0), 0);
            const badge = tabCountMap.get(category.id);
            if (badge) {
                badge.textContent = String(count);
                badge.style.display = count > 0 ? 'inline-flex' : 'none';
            }
        });
    }

    function updateLivePreview() {
        if (!livePreviewTitle || !livePreviewSub) return;

        const count = selectedSymptoms.size;
        if (count === 0) {
            livePreviewTitle.textContent = 'Select 1 or more symptoms to preview matches';
            livePreviewSub.textContent = typeof diseaseDatabase !== 'undefined'
                ? `Weighted analysis across ${diseaseDatabase.diseases.length} conditions & ${itemMap.size} symptoms`
                : 'Weighted symptom analysis';
            return;
        }

        if (typeof analyzeSymptoms !== 'function') {
            livePreviewTitle.textContent = `${count} symptom${count === 1 ? '' : 's'} selected`;
            livePreviewSub.textContent = 'Ready to analyze';
            return;
        }

        const results = analyzeSymptoms(Array.from(selectedSymptoms));
        if (results.length === 0) {
            livePreviewTitle.textContent = 'No matching conditions found';
            livePreviewSub.textContent = 'Try adjusting your selection';
            return;
        }

        const top = results[0];
        livePreviewTitle.textContent = `Top match: ${top.name} (${top.matchPercentage}%)`;
        livePreviewSub.textContent = `${results.length} matching condition${results.length === 1 ? '' : 's'} • showing top ${Math.min(5, results.length)} in full report`;
    }

    function updateUrgentBanner() {
        if (!urgentInlineBanner || !urgentInlineText) return;
        const urgentSelected = [];
        selectedSymptoms.forEach(val => {
            const meta = itemMap.get(val);
            if (meta && meta.urgent) {
                urgentSelected.push(meta.label);
            }
        });

        if (urgentSelected.length > 0) {
            urgentInlineText.textContent = `Urgent symptom selected (${urgentSelected.join(', ')}). If severe, sudden, or worsening, call emergency services (112) immediately.`;
            urgentInlineBanner.style.display = 'flex';
        } else {
            urgentInlineBanner.style.display = 'none';
            urgentInlineText.textContent = '';
        }
    }

    function updateSelectedUI() {
        const count = selectedSymptoms.size;

        if (selectedCountBadge) {
            selectedCountBadge.textContent = String(count);
            selectedCountBadge.classList.toggle('has-selection', count > 0);
        }

        if (clearBtnTop) {
            clearBtnTop.style.display = count > 0 ? 'inline-flex' : 'none';
        }

        selectedTagsContainer.innerHTML = '';
        if (count === 0) {
            const hint = document.createElement('span');
            hint.className = 'empty-hint';
            hint.textContent = 'None selected yet. Tap symptoms below or try a quick preset.';
            selectedTagsContainer.appendChild(hint);
        } else {
            selectedSymptoms.forEach(value => {
                const meta = itemMap.get(value);
                const label = meta ? meta.label : value;

                const pill = document.createElement('span');
                pill.className = meta?.urgent ? 'selected-pill urgent' : 'selected-pill';
                pill.appendChild(document.createTextNode(label));

                const removeBtn = document.createElement('button');
                removeBtn.type = 'button';
                removeBtn.className = 'pill-remove';
                removeBtn.setAttribute('aria-label', `Remove ${label}`);
                removeBtn.textContent = '×';
                removeBtn.addEventListener('click', () => toggleSymptom(value));

                pill.appendChild(removeBtn);
                selectedTagsContainer.appendChild(pill);
            });
        }

        updateTabCounts();
        updateUrgentBanner();
        updateLivePreview();
    }

    function setSymptomSelected(value, shouldSelect) {
        if (!itemMap.has(value)) return;
        const chip = chipMap.get(value);

        if (shouldSelect) {
            selectedSymptoms.add(value);
            if (chip) {
                chip.classList.add('active');
                chip.setAttribute('aria-pressed', 'true');
            }
            clearError();
        } else {
            selectedSymptoms.delete(value);
            if (chip) {
                chip.classList.remove('active');
                chip.setAttribute('aria-pressed', 'false');
            }
        }
    }

    function toggleSymptom(value) {
        setSymptomSelected(value, !selectedSymptoms.has(value));
        updateSelectedUI();
    }

    function clearAllSelections() {
        selectedSymptoms.clear();
        chipMap.forEach(chip => {
            chip.classList.remove('active');
            chip.setAttribute('aria-pressed', 'false');
        });
        clearError();
        updateSelectedUI();
    }

    function getVisibleMatches(query) {
        if (!query) return [];
        const matches = [];
        SYMPTOM_CATEGORIES.forEach(cat => {
            cat.items.forEach(item => {
                const haystack = `${item.label} ${item.value} ${item.desc || ''} ${(item.aliases || []).join(' ')} ${cat.title}`.toLowerCase();
                if (haystack.includes(query)) {
                    const exactStart = item.label.toLowerCase().startsWith(query) ||
                        (item.aliases || []).some(a => a.toLowerCase().startsWith(query));
                    matches.push({ item, score: exactStart ? 2 : 1 });
                }
            });
        });
        return matches.sort((a, b) => b.score - a.score).map(m => m.item);
    }

    function applyFilters() {
        const query = (searchInput?.value || '').trim().toLowerCase();

        if (clearSearchBtn) {
            clearSearchBtn.style.display = query ? 'inline-flex' : 'none';
        }

        let anyVisible = false;
        const matchedItems = query ? getVisibleMatches(query) : null;
        const matchedSet = matchedItems ? new Set(matchedItems.map(i => i.value)) : null;

        SYMPTOM_CATEGORIES.forEach(category => {
            const card = categoryCardMap.get(category.id);
            if (!card) return;

            const inSelectedTab = query || activeCategory === 'all' || activeCategory === category.id;
            if (!inSelectedTab) {
                card.style.display = 'none';
                return;
            }

            let cardHasMatch = false;
            category.items.forEach(item => {
                const chip = chipMap.get(item.value);
                if (!chip) return;
                const isMatch = !matchedSet || matchedSet.has(item.value);
                chip.style.display = isMatch ? '' : 'none';
                if (isMatch) cardHasMatch = true;
            });

            card.style.display = cardHasMatch ? '' : 'none';
            if (cardHasMatch) anyVisible = true;
        });

        if (noSearchResults) {
            noSearchResults.style.display = anyVisible ? 'none' : 'block';
        }

        if (searchTip) {
            if (query && matchedItems && matchedItems.length > 0) {
                const topMatch = matchedItems[0];
                const stateLabel = selectedSymptoms.has(topMatch.value) ? 'remove' : 'add';
                searchTip.textContent = `${matchedItems.length} match${matchedItems.length === 1 ? '' : 'es'} — press Enter to ${stateLabel} "${topMatch.label}"`;
                searchTip.style.display = 'block';
            } else {
                searchTip.style.display = 'none';
                searchTip.textContent = '';
            }
        }
    }

    function renderPresets() {
        if (!presetButtons) return;
        presetButtons.innerHTML = '';

        QUICK_PRESETS.forEach(preset => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'preset-btn';

            const icon = document.createElement('i');
            icon.className = `fas ${preset.icon}`;
            icon.setAttribute('aria-hidden', 'true');
            btn.appendChild(icon);
            btn.appendChild(document.createTextNode(' ' + preset.label));

            btn.addEventListener('click', () => {
                clearAllSelections();
                preset.symptoms.forEach(s => setSymptomSelected(s, true));
                activeCategory = 'all';
                setActiveTab('all');
                if (searchInput) searchInput.value = '';
                applyFilters();
                updateSelectedUI();
            });

            presetButtons.appendChild(btn);
        });
    }

    function setActiveTab(catId) {
        activeCategory = catId;
        if (!categoryTabs) return;
        categoryTabs.querySelectorAll('.category-tab').forEach(tab => {
            const isActive = tab.dataset.category === catId;
            tab.classList.toggle('active', isActive);
            tab.setAttribute('aria-selected', String(isActive));
        });
    }

    function renderCategoryTabs() {
        if (!categoryTabs) return;
        categoryTabs.innerHTML = '';

        const allTabs = [
            { id: 'all', label: 'All', icon: 'fa-th-large' },
            ...SYMPTOM_CATEGORIES.map(c => ({ id: c.id, label: c.shortTitle, icon: c.icon }))
        ];

        allTabs.forEach(tabInfo => {
            const tab = document.createElement('button');
            tab.type = 'button';
            tab.className = tabInfo.id === 'all' ? 'category-tab active' : 'category-tab';
            tab.dataset.category = tabInfo.id;
            tab.setAttribute('role', 'tab');
            tab.setAttribute('aria-selected', String(tabInfo.id === 'all'));

            const icon = document.createElement('i');
            icon.className = `fas ${tabInfo.icon}`;
            icon.setAttribute('aria-hidden', 'true');
            tab.appendChild(icon);
            tab.appendChild(document.createTextNode(' ' + tabInfo.label));

            const badge = document.createElement('span');
            badge.className = 'tab-count';
            badge.style.display = 'none';
            badge.textContent = '0';
            tabCountMap.set(tabInfo.id, badge);
            tab.appendChild(badge);

            tab.addEventListener('click', () => {
                setActiveTab(tabInfo.id);
                if (searchInput && searchInput.value.trim()) {
                    searchInput.value = '';
                }
                applyFilters();
            });

            categoryTabs.appendChild(tab);
        });
    }

    function renderCategories() {
        categoriesContainer.innerHTML = '';

        SYMPTOM_CATEGORIES.forEach(category => {
            const section = document.createElement('section');
            section.className = 'category-card';
            section.dataset.category = category.id;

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

            categoryItemsMap.set(category.id, category.items);

            category.items.forEach(item => {
                itemMap.set(item.value, item);

                const chip = document.createElement('button');
                chip.type = 'button';
                chip.className = item.urgent ? 'symptom-chip is-urgent' : 'symptom-chip';
                chip.dataset.value = item.value;
                chip.setAttribute('aria-pressed', 'false');
                if (item.desc) {
                    chip.title = item.desc;
                }

                if (item.urgent) {
                    const dot = document.createElement('span');
                    dot.className = 'urgent-dot';
                    dot.setAttribute('aria-hidden', 'true');
                    chip.appendChild(dot);
                }

                const labelSpan = document.createElement('span');
                labelSpan.className = 'chip-label';
                labelSpan.textContent = item.label;
                chip.appendChild(labelSpan);

                if (item.desc) {
                    const descSpan = document.createElement('span');
                    descSpan.className = 'chip-desc';
                    descSpan.textContent = item.desc;
                    chip.appendChild(descSpan);
                }

                chip.addEventListener('click', () => toggleSymptom(item.value));

                chipMap.set(item.value, chip);
                chipGrid.appendChild(chip);
            });

            section.appendChild(chipGrid);
            categoryCardMap.set(category.id, section);
            categoriesContainer.appendChild(section);
        });
    }

    function restoreFromQueryString() {
        const params = new URLSearchParams(window.location.search);
        const query = params.get('symptoms');
        if (!query) return;

        const raw = query.split(',');
        const normalized = typeof normalizeSymptoms === 'function'
            ? normalizeSymptoms(raw)
            : raw.map(s => s.trim().toLowerCase()).filter(Boolean);

        normalized.forEach(symptom => setSymptomSelected(symptom, true));
        updateSelectedUI();
    }

    // Initialize UI
    renderPresets();
    renderCategoryTabs();
    renderCategories();
    restoreFromQueryString();
    updateLivePreview();

    if (searchInput) {
        searchInput.addEventListener('input', applyFilters);
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const query = searchInput.value.trim().toLowerCase();
                if (!query) return;
                const matches = getVisibleMatches(query);
                if (matches.length > 0) {
                    toggleSymptom(matches[0].value);
                    searchInput.value = '';
                    applyFilters();
                }
            } else if (e.key === 'Escape') {
                searchInput.value = '';
                applyFilters();
                searchInput.blur();
            }
        });
    }

    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', () => {
            if (searchInput) {
                searchInput.value = '';
                searchInput.focus();
            }
            applyFilters();
        });
    }

    if (resetSearchBtn) {
        resetSearchBtn.addEventListener('click', () => {
            if (searchInput) searchInput.value = '';
            setActiveTab('all');
            applyFilters();
        });
    }

    // Quick keyboard shortcut: press "/" to jump to search
    document.addEventListener('keydown', (e) => {
        if (e.key !== '/' || !searchInput) return;
        const tag = document.activeElement?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || document.activeElement?.isContentEditable) return;
        e.preventDefault();
        searchInput.focus();
    });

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

    clearBtn.addEventListener('click', clearAllSelections);
    if (clearBtnTop) {
        clearBtnTop.addEventListener('click', clearAllSelections);
    }

    window.addEventListener('pageshow', () => {
        analyzeBtn.disabled = false;
        if (loadingSpinner) {
            loadingSpinner.style.display = 'none';
        }
    });
});
