/**
 * CART LOGIC
 * Handles the cart sidebar, adding items, and syncing with localStorage.
 */

document.addEventListener("DOMContentLoaded", () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // ===== SIDEBAR CREATION =====
    const cartSidebar = document.createElement("div");
    cartSidebar.id = "cartSidebar";
    cartSidebar.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <h4 style="margin:0;">🛒 Your Cart</h4>
        <button id="closeCart" style="background:none;border:none;font-size:24px;cursor:pointer;color:inherit;">&times;</button>
      </div>
      <hr>
      <div id="cartItems"></div>
      <hr>
      <div style="display:flex;justify-content:space-between;font-weight:bold;font-size:1.1rem;">
        <span>Total:</span>
        <span><span id="cartTotal">0</span> PKR</span>
      </div>
      <a href="shopingcart.html" style="display:block;text-align:center;background:#d4af37;color:#111;text-decoration:none;padding:12px;margin-top:20px;border-radius:30px;font-weight:bold;">View Full Cart</a>
    `;

    // Internal styles for the sidebar
    Object.assign(cartSidebar.style, {
      position: "fixed",
      top: "0",
      right: "-400px",
      width: "350px",
      height: "100vh",
      background: "#fff",
      color: "#000",
      boxShadow: "-4px 0 15px rgba(0,0,0,0.3)",
      transition: "right 0.4s ease",
      padding: "20px",
      overflowY: "auto",
      zIndex: "9999"
    });
    document.body.appendChild(cartSidebar);

    const cartItemsDiv = cartSidebar.querySelector("#cartItems");
    const cartTotalSpan = cartSidebar.querySelector("#cartTotal");
    const cartCountDisplay = document.getElementById("cart-count");

    // Theme update for sidebar
    function applySidebarTheme() {
        if (document.body.classList.contains("dark")) {
            cartSidebar.style.background = "#1b1b1b";
            cartSidebar.style.color = "#f5f5f5";
            cartSidebar.style.boxShadow = "-4px 0 20px rgba(255,255,255,0.1)";
        } else {
            cartSidebar.style.background = "#fff";
            cartSidebar.style.color = "#000";
            cartSidebar.style.boxShadow = "-4px 0 15px rgba(0,0,0,0.2)";
        }
    }
    applySidebarTheme();

    // Listen for global theme changes
    document.addEventListener('themeChanged', applySidebarTheme);

    // ===== UPDATE CART DISPLAY =====
    const updateCartDisplay = () => {
        cartItemsDiv.innerHTML = "";
        let total = 0;
        
        if (cart.length === 0) {
            cartItemsDiv.innerHTML = "<p style='text-align:center;color:#888;'>Your cart is empty.</p>";
        }

        cart.forEach((item, index) => {
            total += (item.price * (item.qty || 1));
            const itemDiv = document.createElement("div");
            itemDiv.style.borderBottom = "1px solid rgba(0,0,0,0.1)";
            itemDiv.style.margin = "10px 0";
            itemDiv.style.paddingBottom = "10px";
            itemDiv.style.display = "flex";
            itemDiv.style.justifyContent = "space-between";
            itemDiv.style.alignItems = "center";
            
            itemDiv.innerHTML = `
                <div>
                    <div style="font-weight:600;font-size:0.95rem;">${item.name}</div>
                    <small style="color:#777;">${item.qty || 1} x ${item.price} PKR</small>
                </div>
                <button data-index="${index}" class="remove-cart-item" style="border:none;background:none;color:#ff4444;cursor:pointer;font-size:1.1rem;">&times;</button>
            `;
            cartItemsDiv.appendChild(itemDiv);
        });

        cartTotalSpan.textContent = total;
        if (cartCountDisplay) cartCountDisplay.textContent = cart.length;
        localStorage.setItem("cart", JSON.stringify(cart));

        // Add event listeners for removal
        document.querySelectorAll(".remove-cart-item").forEach(btn => {
            btn.addEventListener("click", e => {
                const i = e.target.dataset.index;
                cart.splice(i, 1);
                updateCartDisplay();
            });
        });
    };

    updateCartDisplay();

    // ===== SIDEBAR CONTROLS =====
    const openCart = () => cartSidebar.style.right = "0";
    const closeCart = () => cartSidebar.style.right = "-400px";
    
    cartSidebar.querySelector("#closeCart").addEventListener("click", closeCart);
    document.querySelector(".fa-cart-shopping, .fa-shopping-cart")?.addEventListener("click", openCart);

    // ===== ADD TO CART HANDLER =====
    window.addToCart = function(product) {
        const existingProduct = cart.find(p => p.name === product.name);
        if (existingProduct) {
            existingProduct.qty = (existingProduct.qty || 1) + 1;
        } else {
            cart.push({
                ...product,
                qty: 1
            });
        }
        updateCartDisplay();
        openCart();
    };

    // Generic listener for cart icons and buttons
    document.addEventListener("click", (e) => {
        if (e.target.classList.contains("fa-cart-plus") || e.target.classList.contains("add-to-cart-btn")) {
            const card = e.target.closest(".product-card, .card, .product-container");
            if (!card) return;

            const name = card.querySelector("h6, .card-title, h2")?.textContent?.trim() || "Product";
            const priceText = card.querySelector(".price")?.textContent || "0";
            const price = parseInt(priceText.replace(/\D/g, "")) || 0;
            const image = card.querySelector("img")?.src || "";

            window.addToCart({ name, price, image });
        }
    });
});
