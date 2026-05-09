/**
 * GLOBAL JAVASCRIPT
 * Common functionality for all pages (Theme Toggle, Scroll Reveal, etc.)
 */

document.addEventListener("DOMContentLoaded", () => {
    // ===== THEME TOGGLE =====
    const toggleBtn = document.getElementById('themeToggle') || document.getElementById('themeToggleRight');
    const navbar = document.querySelector('.navbar');
    const icon = toggleBtn?.querySelector('i');
  
    // Apply saved theme
    if (localStorage.getItem('theme') === 'dark') {
      document.body.classList.add('dark');
      navbar?.classList.add('dark');
      if (icon) {
        icon.classList.replace('fa-moon', 'fa-sun');
      }
    }
  
    toggleBtn?.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      navbar?.classList.toggle('dark');
      const isDark = document.body.classList.contains('dark');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      
      if (icon) {
        if (isDark) {
          icon.classList.replace('fa-moon', 'fa-sun');
        } else {
          icon.classList.replace('fa-sun', 'fa-moon');
        }
      }
      
      // Notify other components (like cart sidebar) if they need to update their internal styles
      document.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme: isDark ? 'dark' : 'light' } }));
    });

    // ===== SCROLL REVEAL =====
    const reveals = document.querySelectorAll('.reveal');
    if (reveals.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, i) => {
                if (entry.isIntersecting) {
                    setTimeout(() => entry.target.classList.add('visible'), i * 80);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        reveals.forEach(el => observer.observe(el));
    }

    // ===== SUBSCRIPTION LOGIC =====
    const emailInput = document.getElementById("emailInput");
    const sendBtn = document.getElementById("sendBtn");
  
    emailInput?.addEventListener("keypress", e => {
      if (e.key === "Enter") {
        e.preventDefault();
        sendBtn?.click();
      }
    });
  
    sendBtn?.addEventListener("click", () => {
      const email = emailInput.value.trim();
      if (email) {
        alert(`Thanks for subscribing, ${email}!`);
        emailInput.value = "";
      } else {
        alert("Please enter a valid email.");
      }
    });
});
