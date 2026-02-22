(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory(require("./cart.js"));
  } else {
    root.CartUI = factory(root.CartCore);
  }
})(typeof self !== "undefined" ? self : this, function (CartCore) {
  const formatCOP = (value) =>
    new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP" }).format(value);

  const cartItemHTML = (item) => {
    const totalItem = item.precio * item.cantidad;
    return `
      <li class="cart-item" data-id="${item.id}">
        <div>
          <h4>${item.nombre}</h4>
          <p class="meta">
            Unit: ${formatCOP(item.precio)} · Cant: ${item.cantidad} · Total: <strong>${formatCOP(totalItem)}</strong>
          </p>
        </div>

        <button type="button" data-action="remove" aria-label="Eliminar ${item.nombre}">
          Eliminar
        </button>
      </li>
    `;
  };

  // Recibe document para facilitar test en jsdom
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