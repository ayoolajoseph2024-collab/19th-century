document.addEventListener("DOMContentLoaded", () => {
    const user = requireAuth();
    if (!user) return;

    const grid = document.getElementById("product-grid");
    const searchInput = document.getElementById("product-search");
    const resultsLabel = document.getElementById("results-label");
    const noProducts = document.getElementById("no-products");
    const productDialog = document.getElementById("product-dialog");
    const productDialogContent = document.getElementById("product-dialog-content");
    let activeCategory = "All";

    function renderProducts() {
        const searchTerm = searchInput.value.trim().toLowerCase();
        const visibleProducts = products.filter((product) => {
            const matchesCategory = activeCategory === "All" || product.category === activeCategory;
            return matchesCategory && product.name.toLowerCase().includes(searchTerm);
        });

        grid.innerHTML = visibleProducts.map((product) => `
            <article class="product-card">
                <button class="product-image-button" type="button" data-product-details="${product.id}" aria-label="View details for ${product.name}">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                    <span class="image-category">${product.category}</span>
                </button>
                <div class="product-info">
                    <div><h3>${product.name}</h3><p>${product.category}</p></div>
                    <span class="product-price">${formatPrice(product.price)}</span>
                </div>
                <button class="add-button" type="button" data-add-product="${product.id}">Add to bag <span aria-hidden="true">+</span></button>
            </article>
        `).join("");

        resultsLabel.textContent = `${visibleProducts.length} ${visibleProducts.length === 1 ? "piece" : "pieces"}`;
        noProducts.classList.toggle("hidden", visibleProducts.length > 0);
        grid.classList.toggle("hidden", visibleProducts.length === 0);
    }

    document.querySelectorAll("[data-category]").forEach((button) => {
        button.addEventListener("click", () => {
            activeCategory = button.dataset.category;
            document.querySelectorAll("[data-category]").forEach((filter) => {
                const isActive = filter === button;
                filter.classList.toggle("is-active", isActive);
                filter.setAttribute("aria-pressed", String(isActive));
            });
            renderProducts();
        });
    });

    searchInput.addEventListener("input", renderProducts);

    grid.addEventListener("click", (event) => {
        const addButton = event.target.closest("[data-add-product]");
        if (addButton) {
            addToCart(user, addButton.dataset.addProduct);
            announce("Added to your bag");
            return;
        }

        const detailsButton = event.target.closest("[data-product-details]");
        if (!detailsButton) return;
        const product = products.find((item) => item.id === detailsButton.dataset.productDetails);
        if (!product) return;
        productDialogContent.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="product-dialog-copy">
                <p class="eyebrow">${product.category}</p>
                <h2 id="product-dialog-title">${product.name}</h2>
                <p>${product.description}</p>
                <strong>${formatPrice(product.price)}</strong>
                <button class="button button-dark" type="button" data-dialog-add="${product.id}">Add to bag</button>
            </div>
        `;
        productDialog.showModal();
    });

    productDialog.addEventListener("click", (event) => {
        if (event.target === productDialog || event.target.closest("[data-close-product]")) {
            productDialog.close();
            return;
        }
        const addButton = event.target.closest("[data-dialog-add]");
        if (addButton) {
            addToCart(user, addButton.dataset.dialogAdd);
            productDialog.close();
            announce("Added to your bag");
        }
    });

    renderProducts();
});