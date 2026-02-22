// ====== 1. Datos del Catálogo ======
const PRODUCTS = [
  { id: "p1", nombre: "Teclado Mecánico", precio: 199900, imagen: "https://picsum.photos/seed/keyboard/600/400", categoria: "Tecnología" },
  { id: "p2", nombre: "Mouse Gamer", precio: 89900, imagen: "https://picsum.photos/seed/mouse/600/400", categoria: "Tecnología" },
  { id: "p3", nombre: "Audífonos", precio: 149900, imagen: "https://picsum.photos/seed/headphones/600/400", categoria: "Audio" },
  { id: "p4", nombre: "Cámara Web", precio: 129900, imagen: "https://picsum.photos/seed/webcam/600/400", categoria: "Oficina" },
];

const formatCOP = (value) =>
  new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP" }).format(value);

// ====== 2. Utilidades de Interfaz (Privadas) ======
const calcItemCount = (cart) => cart.reduce((acc, i) => acc + i.cantidad, 0);

const renderBadge = (cart) => {
  const badge = document.getElementById("cartBadge");
  if (!badge) return;
  const count = calcItemCount(cart);
  badge.textContent = String(count);
  badge.style.display = count > 0 ? "flex" : "none";
};

const productCardHTML = (p) => `
  <article class="card" data-id="${p.id}">
    <img src="${p.imagen}" alt="${p.nombre}">
    <div class="card-body">
      <h3 class="card-title">${p.nombre}</h3>
      <p class="card-meta">${p.categoria ?? "Producto"}</p>
      <div class="row">
        <span class="price">${formatCOP(p.precio)}</span>
        <button type="button" data-action="add" aria-label="Agregar ${p.nombre} al carrito">
          Agregar
        </button>
      </div>
    </div>
  </article>
`;

const renderCatalog = (products) => {
  const grid = document.getElementById("productGrid");
  if (grid) grid.innerHTML = products.map(productCardHTML).join("");
};

// ====== 3. Gestión de Estado ======

// Carga inicial desde LocalStorage
let cartState = CartCore.loadCart(localStorage);

/**
 * Orquestador de cambios (Single Source of Truth)
 * Sincroniza el estado con la UI, el Badge y el Storage.
 */
const setCartState = (nextCart) => {
  cartState = nextCart;
  
  // Actualización de componentes visuales
  CartUI.renderCart(cartState, document);
  renderBadge(cartState);
  
  // Persistencia de datos
  CartCore.saveCart(localStorage, cartState);
};

// ====== 4. Manejadores de Eventos (Controladores) ======

const onCatalogClick = (e) => {
  const btn = e.target.closest("button[data-action='add']");
  if (!btn) return;

  const card = btn.closest("[data-id]");
  const productId = card?.dataset?.id;
  const product = PRODUCTS.find((p) => p.id === productId);
  
  if (product) {
    setCartState(CartCore.addToCart(cartState, product));
  }
};

const onCartClick = (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;

  const action = btn.dataset.action;
  const li = btn.closest("[data-id]");
  const productId = li?.dataset?.id;
  
  if (!productId) return;

  // Mapa de acciones para lógica limpia
  const actions = {
    "remove": () => CartCore.removeFromCart(cartState, productId),
    "inc": () => CartCore.incQty(cartState, productId),
    "dec": () => CartCore.decQty(cartState, productId)
  };

  if (actions[action]) {
    setCartState(actions[action]());
  }
};

const onClearClick = () => {
  if (confirm("¿Estás seguro de que deseas vaciar el carrito?")) {
    setCartState(CartCore.clearCart());
  }
};

// ====== 5. Inicialización de la App ======
document.addEventListener("DOMContentLoaded", () => {
  // Renderizado inicial del catálogo
  renderCatalog(PRODUCTS);

  // Renderizado inicial del carrito (con datos persistidos)
  CartUI.renderCart(cartState, document);
  renderBadge(cartState);

  // Asignación de delegación de eventos
  document.getElementById("productGrid")?.addEventListener("click", onCatalogClick);
  document.getElementById("cartList")?.addEventListener("click", onCartClick);
  document.getElementById("btnClear")?.addEventListener("click", onClearClick);
});