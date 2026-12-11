const products = [
  {
    id: 1,
    name: "The Sunday Dress",
    category: "Dresses",
    price: 168,
    tag: "Bestseller",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Ivory", "Black", "Rose"],
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=80",
    alt: "An elegant cream dress on a clothing hanger",
  },
  {
    id: 2,
    name: "The Poet Blouse",
    category: "Clothing",
    price: 118,
    tag: "New arrival",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Ivory", "Blue", "Rose"],
    image: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=900&q=80",
    alt: "A soft, romantic blouse with delicate details",
  },
  {
    id: 3,
    name: "The Heirloom Coat",
    category: "Clothing",
    price: 248,
    tag: "",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Camel", "Black"],
    image: "https://images.unsplash.com/photo-1548126032-079a0fb0099d?auto=format&fit=crop&w=900&q=80",
    alt: "A tailored coat styled for cool-weather dressing",
  },
  {
    id: 4,
    name: "The Rosewood Bag",
    category: "Accessories",
    price: 142,
    tag: "",
    sizes: ["One size"],
    colors: ["Chestnut", "Black"],
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80",
    alt: "A small structured leather handbag",
  },
  {
    id: 5,
    name: "The Afterglow Dress",
    category: "Dresses",
    price: 188,
    tag: "Just in",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Wine", "Black", "Ivory"],
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=900&q=80",
    alt: "A flowing dress with a graceful silhouette",
  },
  {
    id: 6,
    name: "The Keepsake Scarf",
    category: "Accessories",
    price: 68,
    tag: "",
    sizes: ["One size"],
    colors: ["Rose", "Ivory", "Blue"],
    image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=900&q=80",
    alt: "A beautifully patterned silk scarf",
  },
  {
    id: 7,
    name: "The Sunday Cardigan",
    category: "Clothing",
    price: 136,
    tag: "",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Oat", "Rose", "Black"],
    image: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&w=900&q=80",
    alt: "A relaxed knit cardigan in a warm neutral shade",
  },
  {
    id: 8,
    name: "The Fable Dress",
    category: "Dresses",
    price: 198,
    tag: "Small batch",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Ivory", "Wine"],
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=80",
    alt: "A refined dress with a romantic, vintage-inspired shape",
  },

  {
    id: 9,
    name: "The Heritage Coat",
    category: "Clothing",
    price: 256,
    tag: "",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Wine", "Black"],
    image: "https://images.unsplash.com/photo-1684836341569-586c9fbe1e54?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    alt: "A timeless coat with a classic silhouette",
  },
  {
    id: 10,
    name: "The Willow Bag",
    category: "Accessories",
    price: 128,
    tag: "",
    sizes: ["One size"],
    colors: ["Chestnut", "Black"],
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    alt: "A stylish cross-body bag with a modern design",
  },
  {
  id: 11,
    name: "The Serenity Dress",
    category: "Dresses",
    price: 178,
    tag: "Limited edition",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Ivory", "Rose"],
    image: "https://images.unsplash.com/photo-1788526163750-0adf5d80325d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    alt: "A flowing dress with a serene and elegant design",
  },
  {
    id: 12,
    category: "Clothing",
    name: "The Horizon Blouse",
    price: 128,
    tag: "limited edition",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Ivory", "Wine"],
    image: "https://images.unsplash.com/photo-1664645478365-3af95550f2cf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    alt: "A relaxed knit cardigan in a warm neutral shade",
  }

];

const productGrid = document.querySelector(".product-grid");
const filterButtons = document.querySelectorAll(".filter-button");
const cartDrawer = document.querySelector(".cart-drawer");
const cartOverlay = document.querySelector(".cart-overlay");
const cartItems = document.querySelector(".cart-items");
const cartTrigger = document.querySelector(".cart-trigger");
const cartCount = document.querySelector(".cart-count");
const drawerCount = document.querySelector(".drawer-count");
const cartSubtotal = document.querySelector(".cart-subtotal strong");
const cartDelivery = document.querySelector(".cart-delivery strong");
const cartTotal = document.querySelector(".cart-total strong");
const toast = document.querySelector(".toast");

let activeCategory = "All";
let cart = [];
let fulfillment = "ship";
let toastTimer;

function formatPrice(price) {
  return `$${price.toFixed(2)}`;
}

function renderProducts() {
  const visibleProducts = products.filter((product) => {
    return activeCategory === "All" || product.category === activeCategory;
  });

  productGrid.innerHTML = visibleProducts
    .map((product) => {
      return `
        <article class="product-card">
          <div class="product-image-wrap">
            <img class="product-image" src="${product.image}" alt="${product.alt}" loading="lazy" />
            ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ""}
          </div>
          <div class="product-details">
            <h3>${product.name}</h3>
            <span class="product-price">${formatPrice(product.price)}</span>
          </div>
          <p class="product-category">${product.category}</p>
          <div class="product-options">
            <label>
              <span>Size</span>
              <select name="size" aria-label="Choose a size for ${product.name}">
                <option value="" selected disabled>Choose</option>
                ${product.sizes.map((size) => `<option value="${size}">${size}</option>`).join("")}
              </select>
            </label>
            <label>
              <span>Color</span>
              <select name="color" aria-label="Choose a color for ${product.name}">
                <option value="" selected disabled>Choose</option>
                ${product.colors.map((color) => `<option value="${color}">${color}</option>`).join("")}
              </select>
            </label>
          </div>
          <button class="add-to-bag" data-product-id="${product.id}" disabled>Add to bag — ${formatPrice(product.price)}</button>
        </article>
      `;
    })
    .join("");
}

function renderCart() {
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const delivery = fulfillment === "collect" || subtotal >= 150 ? 0 : 8;

  cartCount.textContent = itemCount;
  drawerCount.textContent = `(${itemCount})`;
  cartSubtotal.textContent = formatPrice(subtotal);
  cartDelivery.textContent = delivery === 0 ? "Free" : formatPrice(delivery);
  cartTotal.textContent = formatPrice(subtotal + delivery);
  cartDrawer.classList.toggle("is-empty", cart.length === 0);

  cartItems.innerHTML = cart
    .map(({ product, quantity, size, color }) => {
      return `
        <article class="cart-line">
          <img src="${product.image}" alt="${product.alt}" />
          <div class="cart-line-info">
            <h3>${product.name}</h3>
            <p>${size} · ${color}</p>
            <div class="quantity-controls" aria-label="Quantity for ${product.name}">
              <button data-action="decrease" data-product-id="${product.id}" data-size="${size}" data-color="${color}" aria-label="Remove one ${product.name}">−</button>
              <span>${quantity}</span>
              <button data-action="increase" data-product-id="${product.id}" data-size="${size}" data-color="${color}" aria-label="Add one ${product.name}">+</button>
            </div>
          </div>
          <span class="cart-line-price">${formatPrice(product.price * quantity)}</span>
        </article>
      `;
    })
    .join("");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2200);
}

function openCart() {
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartOverlay.hidden = false;
  document.body.classList.add("cart-open");
  document.querySelector(".close-cart").focus();
}

function closeCart() {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartOverlay.hidden = true;
  document.body.classList.remove("cart-open");
  cartTrigger.focus();
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", isActive);
    });
    renderProducts();
  });
});

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".add-to-bag");
  if (!button) return;

  const card = button.closest(".product-card");
  const size = card.querySelector('[name="size"]').value;
  const color = card.querySelector('[name="color"]').value;
  if (!size || !color) {
    showToast("Choose a size and color first");
    return;
  }

  const product = products.find((item) => item.id === Number(button.dataset.productId));
  if (!product) return;

  const cartItem = cart.find((item) => {
    return item.product.id === product.id && item.size === size && item.color === color;
  });
  if (cartItem) {
    cartItem.quantity += 1;
  } else {
    cart.push({ product, quantity: 1, size, color });
  }

  renderCart();
  showToast(`${product.name} (${size}, ${color}) added to your bag`);
});

productGrid.addEventListener("change", (event) => {
  const select = event.target.closest("select");
  if (!select) return;

  const card = select.closest(".product-card");
  const size = card.querySelector('[name="size"]').value;
  const color = card.querySelector('[name="color"]').value;
  card.querySelector(".add-to-bag").disabled = !size || !color;
});

cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const itemIndex = cart.findIndex((cartItem) => {
    return (
      cartItem.product.id === Number(button.dataset.productId) &&
      cartItem.size === button.dataset.size &&
      cartItem.color === button.dataset.color
    );
  });
  if (itemIndex === -1) return;

  const item = cart[itemIndex];

  if (button.dataset.action === "increase") {
    item.quantity += 1;
  } else if (button.dataset.action === "decrease") {
    item.quantity -= 1;
    if (item.quantity === 0) {
      cart.splice(itemIndex, 1);
    }
  }

  renderCart();
});

cartTrigger.addEventListener("click", openCart);
document.querySelector(".close-cart").addEventListener("click", closeCart);
document.querySelector(".continue-shopping").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);
document.querySelector(".fulfillment-options").addEventListener("change", (event) => {
  fulfillment = event.target.value;
  renderCart();
  document.querySelector(".checkout-button").textContent =
    fulfillment === "collect" ? "Continue with collection →" : "Continue to checkout →";
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && cartDrawer.classList.contains("is-open")) {
    closeCart();
  }
});

document.querySelector(".checkout-button").addEventListener("click", () => {
  if (cart.length > 0) {
    showToast(
      fulfillment === "collect"
        ? "Collection selected. Online checkout is not connected yet."
        : "Delivery selected. Online checkout is not connected yet.",
    );
  }
});

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", !isExpanded);
  menuToggle.setAttribute("aria-label", isExpanded ? "Open menu" : "Close menu");
  mainNav.classList.toggle("is-open", !isExpanded);
});

mainNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  }
});

document.querySelector(".newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const email = document.querySelector("#email-address").value.trim();
  document.querySelector(".newsletter-message").textContent =
    `You're on the list. Look out for a note at ${email}.`;
  event.currentTarget.reset();
});

renderProducts();
renderCart();

const accountTrigger = document.querySelector(".account-trigger");
const savedSession = JSON.parse(localStorage.getItem("19th-century-session") || "null");
if (accountTrigger && savedSession) {
  accountTrigger.textContent = "Account";
  accountTrigger.href = "login.html";
  accountTrigger.setAttribute("aria-label", `Signed in as ${savedSession.name}`);
}
