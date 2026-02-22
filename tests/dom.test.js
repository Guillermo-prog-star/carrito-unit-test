const Cart = require("../js/cart.js");
const UI = require("../js/ui.js");

describe("CartUI - renderCart con jsdom", () => {
  test("renderCart muestra items y subtotal y oculta 'Carrito vacío'", () => {
    document.body.innerHTML = `
      <div id="cartEmpty" style="display:block">Carrito vacío.</div>
      <ul id="cartList"></ul>
      <strong id="cartSubtotal">$0</strong>
    `;

    const cart = [
      { id: "p1", nombre: "X", precio: 100, cantidad: 2 }, // 200
      { id: "p2", nombre: "Y", precio: 50, cantidad: 1 },  // 50
    ];

    // Asegura que calcSubtotal funciona (dep UI -> Cart)
    expect(Cart.calcSubtotal(cart)).toBe(250);

    UI.renderCart(cart, document);

    expect(document.getElementById("cartEmpty").style.display).toBe("none");
    expect(document.querySelectorAll("#cartList .cart-item").length).toBe(2);

    const subtotalText = document.getElementById("cartSubtotal").textContent;
    expect(subtotalText).toContain("250"); // suficiente para validar sin depender del formato exacto
  });

  test("renderCart con carrito vacío muestra mensaje y limpia lista", () => {
    document.body.innerHTML = `
      <div id="cartEmpty" style="display:none">Carrito vacío.</div>
      <ul id="cartList"><li>basura</li></ul>
      <strong id="cartSubtotal">$0</strong>
    `;

    UI.renderCart([], document);

    expect(document.getElementById("cartEmpty").style.display).toBe("block");
    expect(document.getElementById("cartList").innerHTML).toBe("");
  });
});