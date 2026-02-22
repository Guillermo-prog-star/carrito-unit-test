const Cart = require("../js/cart.js");
const UI = require("../js/ui.js");

describe("Cobertura extra (casos borde)", () => {
  test("sanitizeCart: si no es array retorna []", () => {
    expect(Cart.sanitizeCart(null)).toEqual([]);
    expect(Cart.sanitizeCart({})).toEqual([]);
  });

  test("saveCart: retorna false si storage falla", () => {
    const badStorage = { setItem: () => { throw new Error("fail"); } };
    const ok = Cart.saveCart(badStorage, []);
    expect(ok).toBe(false);
  });

  test("loadCart: retorna [] si JSON es válido pero no es array", () => {
    const fakeStorage = {
      getItem: () => JSON.stringify({ hola: "mundo" }),
      setItem: () => {},
    };
    expect(Cart.loadCart(fakeStorage)).toEqual([]);
  });

  test("UI.renderCart: si faltan elementos en DOM no rompe", () => {
    document.body.innerHTML = `<div>No hay cartList/cartEmpty/cartSubtotal</div>`;
    expect(() => UI.renderCart([{ id:"p1", nombre:"X", precio:1, cantidad:1 }], document)).not.toThrow();
  });
});