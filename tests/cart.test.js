const Cart = require("../js/cart.js");

describe("CartCore - lógica de negocio", () => {
  test("addToCart agrega nuevo producto con cantidad 1", () => {
    const cart = [];
    const product = { id: "p1", nombre: "X", precio: 100 };
    const next = Cart.addToCart(cart, product);

    expect(next).toHaveLength(1);
    expect(next[0]).toEqual({ id: "p1", nombre: "X", precio: 100, cantidad: 1 });
    // inmutabilidad básica
    expect(cart).toEqual([]);
  });

  test("addToCart incrementa cantidad si el producto ya existe", () => {
    const cart = [{ id: "p1", nombre: "X", precio: 100, cantidad: 1 }];
    const product = { id: "p1", nombre: "X", precio: 100 };
    const next = Cart.addToCart(cart, product);

    expect(next).toHaveLength(1);
    expect(next[0].cantidad).toBe(2);
  });

  test("removeFromCart elimina por id", () => {
    const cart = [
      { id: "p1", nombre: "X", precio: 100, cantidad: 1 },
      { id: "p2", nombre: "Y", precio: 200, cantidad: 1 },
    ];
    const next = Cart.removeFromCart(cart, "p1");
    expect(next).toHaveLength(1);
    expect(next[0].id).toBe("p2");
  });

  test("calcSubtotal suma precio*cantidad", () => {
    const cart = [
      { id: "p1", nombre: "X", precio: 100, cantidad: 2 }, // 200
      { id: "p2", nombre: "Y", precio: 50, cantidad: 3 },  // 150
    ];
    expect(Cart.calcSubtotal(cart)).toBe(350);
  });

  test("sanitizeCart filtra items inválidos", () => {
    const raw = [
      { id: "p1", nombre: "X", precio: 100, cantidad: 2 },
      { id: "bad", nombre: "B", precio: "no", cantidad: 1 },
      null,
    ];
    const s = Cart.sanitizeCart(raw);
    expect(s).toEqual([{ id: "p1", nombre: "X", precio: 100, cantidad: 2 }]);
  });

  test("loadCart retorna [] si JSON está roto", () => {
    const fakeStorage = {
      getItem: () => "{not-json",
      setItem: () => {},
    };
    expect(Cart.loadCart(fakeStorage)).toEqual([]);
  });

  test("saveCart guarda usando storage inyectado", () => {
    const store = {};
    const fakeStorage = {
      setItem: (k, v) => (store[k] = v),
      getItem: (k) => store[k],
    };

    const cart = [{ id: "p1", nombre: "X", precio: 100, cantidad: 1 }];
    const ok = Cart.saveCart(fakeStorage, cart);

    expect(ok).toBe(true);
    expect(fakeStorage.getItem(Cart.STORAGE_KEY)).toBe(JSON.stringify(cart));
  });
});