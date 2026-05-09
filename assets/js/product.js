/**
 * PRODUCT PAGE SCRIPTS
 * Handles image zoom, thumbnails, and quantity selection.
 */

document.addEventListener("DOMContentLoaded", () => {
    // ===== THUMBNAIL SWITCHER =====
    const mainImage = document.querySelector(".main-image");
    const thumbnails = document.querySelectorAll(".thumbnail");

    thumbnails.forEach(thumb => {
        thumb.addEventListener("click", function() {
            if (mainImage) {
                mainImage.src = this.src;
            }
            thumbnails.forEach(t => t.classList.remove("active"));
            this.classList.add("active");
        });
    });

    // ===== IMAGE ZOOM =====
    const container = document.querySelector(".main-image-container");
    if (container && mainImage) {
        container.addEventListener("mousemove", (e) => {
            const x = e.clientX - container.offsetLeft;
            const y = e.clientY - container.offsetTop;
            mainImage.style.transformOrigin = `${x}px ${y}px`;
            mainImage.style.transform = "scale(2)";
        });

        container.addEventListener("mouseleave", () => {
            mainImage.style.transform = "scale(1)";
            mainImage.style.transformOrigin = "center";
        });
    }

    // ===== QUANTITY SELECTOR =====
    const qtyInput = document.querySelector(".quantity input");
    const plusBtn = document.querySelector(".quantity button:last-child");
    const minusBtn = document.querySelector(".quantity button:first-child");

    plusBtn?.addEventListener("click", () => {
        qtyInput.value = parseInt(qtyInput.value) + 1;
    });

    minusBtn?.addEventListener("click", () => {
        if (parseInt(qtyInput.value) > 1) {
            qtyInput.value = parseInt(qtyInput.value) - 1;
        }
    });
});
