document.addEventListener("DOMContentLoaded", () => {
    const user = requireAuth();
    if (!user) return;

    const itemsList = document.getElementById("cart-items-list");
    const emptyCart = document.getElementById("empty-cart");
    const subtotalElement = document.getElementById("cart-subtotal");
    const totalElement = document.getElementById("cart-total");
    const headingCount = document.getElementById("cart-heading-count");
    const checkoutButton = document.getElementById("checkout-button");
    const checkoutDialog = document.getElementById("checkout-dialog");
    const checkoutContent = document.getElementById("checkout-content");

    function getCartProducts() {
        const cart = getCart(user);
        return Object.entries(cart).reduce((items, [id, quantity]) => {
            const product = products.find((item) => item.id === id);
            if (product) items.push({ product, quantity });
            return items;
        }, []);
    }

    function renderCart() {
        const items = getCartProducts();
        const cartCount = items.reduce((count, item) => count + item.quantity, 0);
        const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

        headingCount.textContent = cartCount ? ` (${cartCount})` : "";
        itemsList.innerHTML = items.map(({ product, quantity }) => `
            <article class="cart-item">
                <img src="${product.image}" alt="${product.name}">
                <div class="cart-item-detail">
                    <p class="eyebrow">${product.category}</p>
                    <h2>${product.name}</h2>
                    <p>${formatPrice(product.price)} each</p>
                    <button class="remove-button" type="button" data-remove="${product.id}">Remove</button>
                </div>
                <div class="quantity-control" aria-label="Quantity for ${product.name}">
                    <button type="button" data-quantity-change="-1" data-product-id="${product.id}" aria-label="Decrease quantity of ${product.name}">−</button>
                    <span>${quantity}</span>
                    <button type="button" data-quantity-change="1" data-product-id="${product.id}" aria-label="Increase quantity of ${product.name}">+</button>
                </div>
                <strong class="cart-item-total">${formatPrice(product.price * quantity)}</strong>
            </article>
        `).join("");

        emptyCart.classList.toggle("hidden", items.length > 0);
        document.querySelector(".cart-column-head").classList.toggle("hidden", items.length === 0);
        subtotalElement.textContent = formatPrice(subtotal);
        totalElement.textContent = formatPrice(subtotal);
        checkoutButton.disabled = items.length === 0;
        updateCartBadge(user);
    }

    itemsList.addEventListener("click", (event) => {
        const quantityButton = event.target.closest("[data-quantity-change]");
        const removeButton = event.target.closest("[data-remove]");
        const cart = getCart(user);

        if (quantityButton) {
            const id = quantityButton.dataset.productId;
            const updatedQuantity = (cart[id] || 0) + Number(quantityButton.dataset.quantityChange);
            if (updatedQuantity > 0) cart[id] = updatedQuantity;
            else delete cart[id];
            saveCart(user, cart);
            renderCart();
            return;
        }
        if (removeButton) {
            delete cart[removeButton.dataset.remove];
            saveCart(user, cart);
            renderCart();
        }
    });

    checkoutButton.addEventListener("click", () => {
        const items = getCartProducts();
        if (!items.length) return;
        const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
        checkoutContent.innerHTML = `
            <p class="eyebrow">Just one more thing</p>
            <h2 id="checkout-title">Review your order</h2>
            <p class="checkout-dialog-intro">This is a simulated checkout. Take a final look at your selection.</p>
            <div class="checkout-order-lines">${items.map(({ product, quantity }) => `
                <div class="summary-line"><span>${product.name} <span class="order-quantity">× ${quantity}</span></span><strong>${formatPrice(product.price * quantity)}</strong></div>
            `).join("")}</div>
            <div class="summary-line summary-total"><span>Order total</span><strong>${formatPrice(subtotal)}</strong></div>
            <button class="button button-dark checkout-button" type="button" id="place-order">Place demo order <span aria-hidden="true">→</span></button>
        `;
        checkoutDialog.showModal();
    });

    checkoutContent.addEventListener("click", (event) => {
        if (!event.target.closest("#place-order")) return;
        const items = getCartProducts();
        if (!items.length) {
            checkoutDialog.close();
            renderCart();
            return;
        }
        const completedItems = items.map(({ product, quantity }) => ({ name: product.name, quantity }));
        const completedTotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
        localStorage.removeItem(getCartStorageKey(user));
        renderCart();
        checkoutContent.innerHTML = `
            <div class="order-success-mark" aria-hidden="true">✓</div>
            <p class="eyebrow">All yours</p>
            <h2 id="checkout-title">Order confirmed.</h2>
            <p class="checkout-dialog-intro">Thanks, <span id="checkout-first-name"></span>! Your demo order is all set. Your bag is now empty.</p>
            <div class="checkout-order-lines">${completedItems.map((item) => `
                <div class="summary-line"><span>${item.name}</span><strong>× ${item.quantity}</strong></div>
            `).join("")}</div>
            <div class="summary-line summary-total"><span>Order total</span><strong>${formatPrice(completedTotal)}</strong></div>
            <button class="button button-dark checkout-button" type="button" data-close-checkout>Back to your bag</button>
        `;
        document.getElementById("checkout-first-name").textContent = user.fullName.trim().split(/\s+/)[0] || "there";
    });

    checkoutDialog.addEventListener("click", (event) => {
        if (event.target === checkoutDialog || event.target.closest("[data-close-checkout]")) checkoutDialog.close();
    });

    renderCart();
});
