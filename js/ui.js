(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory(require("./cart.js"));
  } else {
    root.CartUI = factory(root.CartCore);
  }
})(typeof self !== "undefined" ? self : this, function (CartCore) {
  
  const formatCOP = (value) =>
    new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP" }).format(value);

  // Versión única y corregida con botones de incremento/decremento
  const cartItemHTML = (item) => {
    const totalItem = item.precio * item.cantidad;
    return `
      <li class="cart-item" data-id="${item.id}">
        <div class="cart-item-info">
          <h4>${item.nombre}</h4>
          <p class="meta">
            Unit: ${formatCOP(item.precio)} · 
            Cant: <strong>${item.cantidad}</strong> · 
            Total: <strong>${formatCOP(totalItem)}</strong>
          </p>

          <div class="qty-row">
            <button type="button" data-action="dec" aria-label="Disminuir cantidad de ${item.nombre}">-</button>
            <button type="button" data-action="inc" aria-label="Aumentar cantidad de ${item.nombre}">+</button>
          </div>
        </div>

        <button type="button" class="btn-remove" data-action="remove" aria-label="Eliminar ${item.nombre}">
          Eliminar
        </button>
      </li>
    `;
  };

  /**
   * Renderiza el carrito en el DOM.
   * @param {Array} cart - Estado actual del carrito.
   * @param {Document} doc - Referencia al documento (inyectable para JSDOM).
   */
  const renderCart = (cart, doc = document) => {
    const list = doc.getElementById("cartList");
    const empty = doc.getElementById("cartEmpty");
    const subtotalEl = doc.getElementById("cartSubtotal");

    if (!list || !empty || !subtotalEl) return;

    if (cart.length === 0) {
      empty.style.display = "block";
      list.innerHTML = "";
    } else {
      empty.style.display = "none";
      list.innerHTML = cart.map(cartItemHTML).join("");
    }

    subtotalEl.textContent = formatCOP(CartCore.calcSubtotal(cart));
  };

  return { renderCart };
});