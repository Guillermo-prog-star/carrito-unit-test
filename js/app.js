// ====== Datos (catálogo) ======
const PRODUCTS = [
  { id: "p1", nombre: "Teclado Mecánico", precio: 199900, imagen: "https://picsum.photos/seed/keyboard/600/400", categoria: "Tecnología" },
  { id: "p2", nombre: "Mouse Gamer", precio: 89900, imagen: "https://picsum.photos/seed/mouse/600/400", categoria: "Tecnología" },
  { id: "p3", nombre: "Audífonos", precio: 149900, imagen: "https://picsum.photos/seed/headphones/600/400", categoria: "Audio" },
  { id: "p4", nombre: "Cámara Web", precio: 129900, imagen: "https://picsum.photos/seed/webcam/600/400", categoria: "Oficina" },
];

const formatCOP = (value) =>
  new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP" }).format(value);

// ====== Render catálogo ======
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
  grid.innerHTML = products.map(productCardHTML).join("");
};

// ====== Estado (carga desde LocalStorage usando CartCore) ======
let cartState = CartCore.loadCart(localStorage);

// ====== Set state (un solo lugar con efectos) ======
const setCartState = (nextCart) => {
  cartState = nextCart;
  CartUI.renderCart(cartState, document);
  CartCore.saveCart(localStorage, cartState);
};

// ====== Eventos ======
const onCatalogClick = (e) => {
  const btn = e.target.closest("button[data-action='add']");
  if (!btn) return;

  const card = btn.closest("[data-id]");
  const productId = card?.dataset?.id;
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  setCartState(CartCore.addToCart(cartState, product));
};

const onCartClick = (e) => {
  const btn = e.target.closest("button[data-action='remove']");
  if (!btn) return;

  const li = btn.closest("[data-id]");
  const productId = li?.dataset?.id;
  if (!productId) return;

  setCartState(CartCore.removeFromCart(cartState, productId));
};

const onClearClick = () => {
  setCartState(CartCore.clearCart());
};

// ====== Init ======
document.addEventListener("DOMContentLoaded", () => {
  renderCatalog(PRODUCTS);

  // Render inicial
  CartUI.renderCart(cartState, document);

  document.getElementById("productGrid").addEventListener("click", onCatalogClick);
  document.getElementById("cartList").addEventListener("click", onCartClick);
  document.getElementById("btnClear").addEventListener("click", onClearClick);
});