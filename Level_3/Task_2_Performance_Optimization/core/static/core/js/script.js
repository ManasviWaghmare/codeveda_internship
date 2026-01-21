// Web Vitals & Performance Monitoring

const lcpDisplay = document.getElementById('lcp-display');
const fcpDisplay = document.getElementById('fcp-display');
const loadDisplay = document.getElementById('load-display');

function updateMetric(element, value, thresholdGood = 2500, thresholdPoor = 4000) {
    element.textContent = value;
    element.classList.remove('pending');

    // Parse numeric value for color coding
    const numVal = parseFloat(value);
    if (!isNaN(numVal)) {
        if (numVal <= thresholdGood) {
            element.classList.add('good');
        } else if (numVal <= thresholdPoor) {
            element.classList.add('needs-improvement');
        } else {
            element.classList.add('poor');
        }
    }
}

// 1. Measure LCP (Largest Contentful Paint)
new PerformanceObserver((entryList) => {
    const entries = entryList.getEntries();
    const lastEntry = entries[entries.length - 1];
    updateMetric(lcpDisplay, lastEntry.startTime.toFixed(2) + ' ms');
    console.log('LCP:', lastEntry.startTime);
}).observe({ type: 'largest-contentful-paint', buffered: true });

// 2. Measure FCP (First Contentful Paint)
new PerformanceObserver((entryList) => {
    const entries = entryList.getEntries();
    if (entries.length > 0) {
        const fcp = entries[0];
        updateMetric(fcpDisplay, fcp.startTime.toFixed(2) + ' ms', 1800, 3000);
        console.log('FCP:', fcp.startTime);
    }
}).observe({ type: 'paint', buffered: true });

// 3. Measure Window Load Time
window.addEventListener('load', () => {
    // Navigation Timing API
    const navEntry = performance.getEntriesByType('navigation')[0];
    const loadTime = navEntry.loadEventEnd - navEntry.startTime;
    updateMetric(loadDisplay, loadTime.toFixed(2) + ' ms');
    console.log('Full Load Time:', loadTime);

    // Initializing Layout Animation for Demo
    document.querySelectorAll('.gallery-img[loading="eager"]').forEach(img => {
        img.classList.add('loaded');
    });
});

// Demo: Add 'loaded' class when lazy images load
document.addEventListener('DOMContentLoaded', () => {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    lazyImages.forEach(img => {
        img.onload = () => {
            img.classList.add('loaded');
        };
    });
});
