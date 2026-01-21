let count = 0;

const display = document.getElementById('countDisplay');
const incrementBtn = document.getElementById('incrementBtn');
const decrementBtn = document.getElementById('decrementBtn');
const resetBtn = document.getElementById('resetBtn');

function updateDisplay() {
    display.textContent = count;

    // Simple animation trigger
    display.style.animation = 'none';
    display.offsetHeight; /* trigger reflow */
    display.style.animation = 'fadeIn 0.2s ease';
}

incrementBtn.addEventListener('click', () => {
    count++;
    updateDisplay();
});

decrementBtn.addEventListener('click', () => {
    if (count > 0) {
        count--;
        updateDisplay();
    } else {
        // Optional: Shake effect or visual feedback that it can't go below 0
        display.style.color = '#e74c3c';
        setTimeout(() => display.style.color = '#3498db', 200);
    }
});

resetBtn.addEventListener('click', () => {
    count = 0;
    updateDisplay();
});
