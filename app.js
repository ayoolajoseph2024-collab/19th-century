const STORE_KEYS = {
    users: "users",
    currentUser: "currentUser"
};

function getCurrentUser() {
    try {
        const user = JSON.parse(localStorage.getItem(STORE_KEYS.currentUser));
        return user && typeof user.email === "string" && typeof user.fullName === "string" ? user : null;
    } catch (error) {
        return null;
    }
}

function requireAuth() {
    const user = getCurrentUser();
    if (!user) {
        window.location.replace("login.html");
        return null;
    }
    return user;
}

function getCartStorageKey(user) {
    return `fieldwork-cart-${encodeURIComponent(user.email.toLowerCase())}`;
}

function getCart(user) {
    try {
        const cart = JSON.parse(localStorage.getItem(getCartStorageKey(user)) || "{}");
        if (!cart || Array.isArray(cart) || typeof cart !== "object") return {};
        return Object.keys(cart).reduce((validCart, id) => {
            const quantity = Number(cart[id]);
            if (Number.isInteger(quantity) && quantity > 0) validCart[id] = quantity;
            return validCart;
        }, {});
    } catch (error) {
        return {};
    }
}

function saveCart(user, cart) {
    localStorage.setItem(getCartStorageKey(user), JSON.stringify(cart));
    updateCartBadge(user);
}

function getCartCount(user) {
    return Object.values(getCart(user)).reduce((count, quantity) => count + quantity, 0);
}

function updateCartBadge(user) {
    const count = getCartCount(user);
    document.querySelectorAll("[data-cart-count]").forEach((badge) => {
        badge.textContent = String(count);
        badge.setAttribute("aria-label", `${count} items in cart`);
    });
}

function formatPrice(price) {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 2
    }).format(price);
}

function addToCart(user, productId) {
    const cart = getCart(user);
    cart[productId] = (cart[productId] || 0) + 1;
    saveCart(user, cart);
}

function announce(message) {
    const notice = document.querySelector("[data-notice]");
    if (!notice) return;
    notice.textContent = message;
    notice.classList.add("is-visible");
    window.setTimeout(() => notice.classList.remove("is-visible"), 2400);
}

document.addEventListener("DOMContentLoaded", () => {
    const user = getCurrentUser();
    if (user) {
        updateCartBadge(user);
        const greeting = document.getElementById("user-greeting");
        if (greeting) greeting.textContent = user.fullName.trim().split(/\s+/)[0] || "there";
    }

    document.querySelectorAll("[data-logout]").forEach((button) => {
        button.addEventListener("click", () => {
            localStorage.removeItem(STORE_KEYS.currentUser);
            window.location.replace("login.html");
        });
    });
});
