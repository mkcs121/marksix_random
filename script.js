document.addEventListener('DOMContentLoaded', () => {
    const numberSetsDisplay = document.getElementById('number-sets-display');
    const generateAllBtn = document.getElementById('generate-all-btn');
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    const setsCountInput = document.getElementById('sets-count-input');
    const setsIncrementBtn = document.getElementById('sets-increment-btn');
    const setsDecrementBtn = document.getElementById('sets-decrement-btn');

    const NUM_PER_SET = 6;
    const MIN_NUM_VALUE = 1;
    const MAX_NUM_VALUE = 49;
    const MIN_SETS_COUNT = 1;
    const MAX_SETS_COUNT = 10;

    let currentSets = [];

    // --- Mark Six Accurate Color Mapping ---
    // Using Sets for efficient O(1) lookup
    const RED_BALLS = new Set([1, 2, 7, 8, 12, 13, 18, 19, 23, 24, 29, 30, 34, 35, 40, 45, 46]);
    const BLUE_BALLS = new Set([3, 4, 9, 10, 14, 15, 20, 25, 26, 31, 36, 37, 41, 42, 47, 48]);
    const GREEN_BALLS = new Set([5, 6, 11, 16, 17, 21, 22, 27, 28, 32, 33, 38, 39, 43, 44, 49]);

    // --- Theme Logic ---
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        body.classList.add(savedTheme);
        themeToggle.checked = savedTheme === 'dark-theme';
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        body.classList.add('dark-theme');
        themeToggle.checked = true;
    } else {
        body.classList.add('light-theme');
        themeToggle.checked = false;
    }

    themeToggle.addEventListener('change', () => {
        if (themeToggle.checked) {
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
            localStorage.setItem('theme', 'dark-theme');
        } else {
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
            localStorage.setItem('theme', 'light-theme');
        }
    });

    // --- Number Generation Logic ---
    function generateSingleUniqueRandomSet() {
        const numbers = new Set();
        while (numbers.size < NUM_PER_SET) {
            const randomNumber = Math.floor(Math.random() * (MAX_NUM_VALUE - MIN_NUM_VALUE + 1)) + MIN_NUM_VALUE;
            numbers.add(randomNumber);
        }
        return Array.from(numbers).sort((a, b) => a - b);
    }

    function generateAllNumberSets() {
        const setsCount = parseInt(setsCountInput.value, 10);
        currentSets = [];
        for (let i = 0; i < setsCount; i++) {
            currentSets.push(generateSingleUniqueRandomSet());
        }
        renderAllNumberSets();
    }

    // --- Render all sets to the DOM (now with TRUE Mark Six colors!) ---
    function renderAllNumberSets() {
        numberSetsDisplay.innerHTML = '';

        currentSets.forEach((set, setIndex) => {
            const setWrapper = document.createElement('div');
            setWrapper.classList.add('number-set-wrapper');

            const setHeader = document.createElement('h2');
            setHeader.classList.add('set-header');
            setHeader.textContent = `Set #${setIndex + 1}`;
            setWrapper.appendChild(setHeader);

            const numberGrid = document.createElement('div');
            numberGrid.classList.add('number-grid');

            set.forEach(num => {
                const numberBall = document.createElement('div');
                numberBall.classList.add('number-ball');
                numberBall.textContent = num;

                // NEW: Apply Mark Six color class based on the exact number lists you provided
                if (RED_BALLS.has(num)) {
                    numberBall.classList.add('ball-red');
                } else if (BLUE_BALLS.has(num)) {
                    numberBall.classList.add('ball-blue');
                } else if (GREEN_BALLS.has(num)) {
                    numberBall.classList.add('ball-green');
                }
                // No else needed, as all numbers 1-49 are covered by these three sets

                numberGrid.appendChild(numberBall);
            });
            setWrapper.appendChild(numberGrid);
            numberSetsDisplay.appendChild(setWrapper);
        });
    }

    // --- Sets Count Control Logic ---
    function updateSetsCount(delta) {
        let newCount = parseInt(setsCountInput.value, 10) + delta;
        newCount = Math.max(MIN_SETS_COUNT, Math.min(MAX_SETS_COUNT, newCount));
        setsCountInput.value = newCount;
        generateAllNumberSets();
    }

    setsIncrementBtn.addEventListener('click', () => updateSetsCount(1));
    setsDecrementBtn.addEventListener('click', () => updateSetsCount(-1));
    setsCountInput.addEventListener('change', (event) => {
        let value = parseInt(event.target.value, 10);
        if (isNaN(value) || value < MIN_SETS_COUNT || value > MAX_SETS_COUNT) {
            alert(`HEY! The number of sets must be between ${MIN_SETS_COUNT} and ${MAX_SETS_COUNT}. Don't be a smartass.`);
            event.target.value = currentSets.length > 0 ? currentSets.length : 1;
        }
        generateAllNumberSets();
    });
    setsCountInput.addEventListener('blur', (event) => {
        let value = parseInt(event.target.value, 10);
        if (isNaN(value) || value < MIN_SETS_COUNT || value > MAX_SETS_COUNT) {
            event.target.value = currentSets.length > 0 ? currentSets.length : 1;
        }
        generateAllNumberSets();
    });

    // --- Initial setup ---
    setsCountInput.value = 1;
    generateAllNumberSets();

    // --- Event listener for the "GENERATE ALL NEW SETS!" button ---
    generateAllBtn.addEventListener('click', generateAllNumberSets);
});