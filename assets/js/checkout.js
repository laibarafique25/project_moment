/**
 * CHECKOUT PAGE SCRIPTS
 */

document.addEventListener("DOMContentLoaded", () => {
    const checkoutForm = document.getElementById("checkoutForm");
    
    checkoutForm?.addEventListener("submit", (e) => {
        if (!checkoutForm.checkValidity()) {
            e.preventDefault();
            e.stopPropagation();
        } else {
            e.preventDefault();
            alert("Order placed successfully! Thank you for shopping with Moments.");
            localStorage.removeItem("cart");
            window.location.href = "index.html";
        }
        checkoutForm.classList.add("was-validated");
    });
});
