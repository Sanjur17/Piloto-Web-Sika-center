const productGrid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#product-search");
const resultMessage = document.querySelector("#results-message");
const emptyState = document.querySelector("#empty-state");
const quoteDrawer = document.querySelector("#quote-drawer");
const quoteBackdrop = document.querySelector(".quote-backdrop");
const quoteItems = document.querySelector("#quote-items");
const quoteEmpty = document.querySelector("#quote-empty");
const sendQuoteButton = document.querySelector("#send-quote");
const toast = document.querySelector("#toast");
const productDialog = document.querySelector("#product-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogDescription = document.querySelector("#dialog-description");
const dialogAddButton = document.querySelector("#dialog-add");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");
const quoteStorageKey = "sika-center-quote";

const products = [...document.querySelectorAll(".product-card")];
const categoryButtons = [...document.querySelectorAll(".filter-chip")];
const validCategories = new Set(["todos", ...products.map((product) => product.dataset.category)]);
let activeCategory = "todos";
let quote = loadQuote();
let activeDialogProduct = "";
let toastTimeout;

function loadQuote() {
    try {
        const saved = JSON.parse(localStorage.getItem(quoteStorageKey) || "[]");
        return Array.isArray(saved) ? saved.filter((name) => products.some((product) => product.dataset.name.includes(name.toLowerCase()))) : [];
    } catch (error) {
        console.warn("No se pudo recuperar la cotización guardada.", error);
        return [];
    }
}

function saveQuote() {
    try {
        localStorage.setItem(quoteStorageKey, JSON.stringify(quote));
    } catch (error) {
        console.warn("No se pudo guardar la cotización en este navegador.", error);
    }
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function renderQuote() {
    document.querySelectorAll(".quote-count").forEach((count) => {
        count.textContent = String(quote.length);
    });
    quoteItems.replaceChildren();

    quote.forEach((name) => {
        const item = document.createElement("li");
        item.className = "quote-item";
        const productName = document.createElement("strong");
        productName.textContent = name;
        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.textContent = "Quitar";
        removeButton.setAttribute("aria-label", `Quitar ${name} de la cotización`);
        removeButton.addEventListener("click", () => {
            quote = quote.filter((product) => product !== name);
            saveQuote();
            renderQuote();
            syncProductButtons();
        });
        item.append(productName, removeButton);
        quoteItems.append(item);
    });

    quoteEmpty.hidden = quote.length > 0;
    quoteItems.hidden = quote.length === 0;
    sendQuoteButton.disabled = quote.length === 0;
}

function syncProductButtons() {
    document.querySelectorAll("[data-add-product]").forEach((button) => {
        const isAdded = quote.includes(button.dataset.addProduct);
        button.classList.toggle("is-added", isAdded);
        button.textContent = isAdded ? "✓" : "＋";
        button.setAttribute(
            "aria-label",
            `${isAdded ? "Quitar" : "Agregar"} ${button.dataset.addProduct} ${isAdded ? "de" : "a"} mi cotización`
        );
    });
}

function updateProducts() {
    const searchTerm = searchInput.value.trim().toLocaleLowerCase("es");
    let visibleCount = 0;

    products.forEach((product) => {
        const matchesCategory = activeCategory === "todos" || product.dataset.category === activeCategory;
        const matchesSearch = !searchTerm || product.dataset.name.toLocaleLowerCase("es").includes(searchTerm);
        const isVisible = matchesCategory && matchesSearch;
        product.hidden = !isVisible;
        if (isVisible) visibleCount += 1;
    });

    emptyState.hidden = visibleCount > 0;
    resultMessage.textContent = searchTerm ? `${visibleCount} ${visibleCount === 1 ? "producto encontrado" : "productos encontrados"}` : "";
}

function openQuote() {
    quoteDrawer.classList.add("is-open");
    quoteBackdrop.classList.add("is-open");
    quoteDrawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("drawer-open");
    quoteDrawer.querySelector(".drawer-close").focus();
}

function closeQuote() {
    quoteDrawer.classList.remove("is-open");
    quoteBackdrop.classList.remove("is-open");
    quoteDrawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("drawer-open");
}

function addProduct(name) {
    if (!name || quote.includes(name)) {
        showToast("Ese producto ya está en tu cotización.");
        return;
    }
    quote.push(name);
    saveQuote();
    renderQuote();
    syncProductButtons();
    showToast(`${name} se agregó a tu cotización.`);
}

categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
        activeCategory = button.dataset.filter;
        categoryButtons.forEach((categoryButton) => {
            const isActive = categoryButton === button;
            categoryButton.classList.toggle("is-active", isActive);
            categoryButton.setAttribute("aria-pressed", String(isActive));
        });
        updateProducts();
    });
});

searchInput.addEventListener("input", updateProducts);
document.querySelector("[data-reset-search]").addEventListener("click", () => {
    searchInput.value = "";
    activeCategory = "todos";
    categoryButtons.forEach((button) => {
        const isActive = button.dataset.filter === "todos";
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });
    updateProducts();
});

document.querySelectorAll("[data-add-product]").forEach((button) => {
    button.addEventListener("click", () => {
        const name = button.dataset.addProduct;
        if (quote.includes(name)) {
            quote = quote.filter((product) => product !== name);
            saveQuote();
            renderQuote();
            syncProductButtons();
            showToast(`${name} se quitó de tu cotización.`);
            return;
        }
        addProduct(name);
    });
});

document.querySelectorAll("[data-product-info]").forEach((button) => {
    button.addEventListener("click", () => {
        const card = button.closest(".product-card");
        activeDialogProduct = card.querySelector("[data-add-product]").dataset.addProduct;
        dialogTitle.textContent = button.dataset.productInfo;
        dialogDescription.textContent = card.querySelector(".product-card__body > p:not(.product-category)").textContent;
        dialogAddButton.textContent = quote.includes(activeDialogProduct) ? "Quitar de mi cotización −" : "Agregar a mi cotización ＋";
        productDialog.showModal();
    });
});

dialogAddButton.addEventListener("click", () => {
    if (quote.includes(activeDialogProduct)) {
        quote = quote.filter((name) => name !== activeDialogProduct);
        saveQuote();
        renderQuote();
        syncProductButtons();
        showToast(`${activeDialogProduct} se quitó de tu cotización.`);
    } else {
        addProduct(activeDialogProduct);
    }
    productDialog.close();
});

document.querySelectorAll("[data-open-quote]").forEach((button) => button.addEventListener("click", openQuote));
document.querySelectorAll("[data-close-quote]").forEach((button) => button.addEventListener("click", closeQuote));

sendQuoteButton.addEventListener("click", () => {
    closeQuote();
    const interest = document.querySelector('select[name="interest"]');
    interest.value = "Quiero cotizar varios productos";
    document.querySelector('textarea[name="details"]').value = `Productos de interés: ${quote.join(", ")}`;
    document.querySelector("#contact-form").scrollIntoView({ behavior: "smooth", block: "center" });
    document.querySelector('input[name="name"]').focus({ preventScroll: true });
    showToast("Tus productos ya están listados. Completa tus datos para terminar.");
});

menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Abrir menú" : "Cerrar menú");
    mainNav.classList.toggle("is-open", !isOpen);
});

mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menú");
        mainNav.classList.remove("is-open");
    });
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeQuote();
});

document.querySelector("#contact-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const feedback = document.querySelector("#form-feedback");
    feedback.textContent = "Gracias. Tu consulta se validó, pero esta demo todavía no transmite datos. Conecta el formulario con el correo o WhatsApp de tu negocio para recibirla.";
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
renderQuote();
syncProductButtons();