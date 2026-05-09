/**
 * ABOUT US PAGE SCRIPTS
 */

document.addEventListener("DOMContentLoaded", () => {
    // ===== COUNTER ANIMATION =====
    function animateCount(id, target) {
        const el = document.getElementById(id);
        if (!el) return;
        let current = 0;
        const duration = 2000; // 2 seconds
        const stepTime = 25;
        const totalSteps = duration / stepTime;
        const stepIncrement = Math.ceil(target / totalSteps);
        
        const timer = setInterval(() => {
            current += stepIncrement;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            el.textContent = current;
        }, stepTime);
    }

    // Trigger counters when stats section is visible
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        let counted = false;
        const statsObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !counted) {
                counted = true;
                animateCount('count1', 500);
                animateCount('count2', 1200);
                animateCount('count3', 4);
                animateCount('count4', 30);
            }
        }, { threshold: 0.3 });
        statsObserver.observe(statsSection);
    }
});
