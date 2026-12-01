// =========================
// 1. MENÚ PARA CELULARES
// =========================
const menuButton = document.getElementById('menuButton');
const nav = document.getElementById('nav');

menuButton.addEventListener('click', () => {
    nav.classList.toggle('open');
});

// =========================
// 2. CARRITO DEMOSTRATIVO
// =========================
const cartCount = document.getElementById('cartCount');
const cartButton = document.getElementById('cartButton');
const addButtons = document.querySelectorAll('.add-button');
let cartItems = 0;

addButtons.forEach((button) => {
    button.addEventListener('click', () => {
        cartItems += 1;
        cartCount.textContent = cartItems;
        const productName = button.dataset.product;
        alert(`${productName} agregado al carrito (demostración).`);
    });
});

cartButton.addEventListener('click', () => {
    alert(`Tenés ${cartItems} producto(s) en el carrito.`);
});
