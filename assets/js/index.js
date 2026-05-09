/**
 * HOME PAGE SCRIPTS
 */

document.addEventListener("DOMContentLoaded", () => {
    // ===== ALIGN PROMO BANNER HEIGHTS WITH PRODUCT CARDS =====
    const setPromoHeights = () => {
        const card = document.querySelector('.product-card');
        const promos = document.querySelectorAll('.promo-banner');
        if (!card || promos.length === 0) return;
        
        const h = Math.ceil(card.getBoundingClientRect().height);
        promos.forEach(p => p.style.height = h + 'px');
    };

    // Initial set
    setPromoHeights();

    // Update on resize with debounce
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(setPromoHeights, 150);
    });

    // Update when images load
    window.addEventListener('load', setPromoHeights);

    // Observe changes in the product grid
    const grid = document.querySelector('.col-lg-8 .row');
    if (grid) {
        const observer = new MutationObserver(() => setPromoHeights());
        observer.observe(grid, { childList: true, subtree: true, attributes: true });
    }
});
