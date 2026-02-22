const Cart = require("../js/cart.js");

describe("CartCore - lógica de negocio", () => {
  
  test("addToCart agrega nuevo producto con cantidad 1", () => {
    const cart = [];
    const product = { id: "p1", nombre: "X", precio: 100 };
    const next = Cart.addToCart(cart, product);

    expect(next).toHaveLength(1);
    expect(next[0]).toEqual({ id: "p1", nombre: "X", precio: 100, cantidad: 1 });
    // Prueba de inmutabilidad: el original no debe cambiar
    expect(cart).toEqual([]);
  });

  test("addToCart incrementa cantidad si el producto ya existe", () => {
    const cart = [{ id: "p1", nombre: "X", precio: 100, cantidad: 1 }];
    const product = { id: "p1", nombre: "X", precio: 100 };
    const next = Cart.addToCart(cart, product);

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

  test("calcSubtotal suma precio * cantidad correctamente", () => {
    const cart = [
      { id: "p1", nombre: "X", precio: 100, cantidad: 2 }, // 200
      { id: "p2", nombre: "Y", precio: 50, cantidad: 3 },  // 150
    ];
    expect(Cart.calcSubtotal(cart)).toBe(350);
  });

  test("sanitizeCart filtra items inválidos y limpia formatos", () => {
    const raw = [
      { id: "p1", nombre: "X", precio: 100, cantidad: 2.5 }, // cantidad debe ser entera
      { id: "bad", nombre: "B", precio: "no", cantidad: 1 }, // precio inválido
      null,
      "no soy un objeto"
    ];
    const s = Cart.sanitizeCart(raw);
    expect(s).toHaveLength(1);
    expect(s[0].cantidad).toBe(2); // Valida el Math.floor
  });

  test("loadCart maneja errores de JSON y storage vacío", () => {
    const fakeStorage = {
      getItem: (key) => key === "broken" ? "{not-json" : null,
      setItem: () => {},
    };
    // Caso JSON roto
    expect(Cart.loadCart(fakeStorage)).toEqual([]);
    // Caso storage vacío (null)
    expect(Cart.loadCart(fakeStorage)).toEqual([]);
  });

  test("saveCart guarda datos y maneja excepciones", () => {
    const store = {};
    const fakeStorage = {
      setItem: (k, v) => { store[k] = v; },
      getItem: (k) => store[k]
    };

    const cart = [{ id: "p1", nombre: "X", precio: 100, cantidad: 1 }];
    const ok = Cart.saveCart(fakeStorage, cart);

    expect(ok).toBe(true);
    expect(JSON.parse(store[Cart.STORAGE_KEY])).toEqual(cart);

    // Caso de error (simular storage lleno)
    const brokenStorage = {
      setItem: () => { throw new Error("Disk full"); }
    };
    expect(Cart.saveCart(brokenStorage, cart)).toBe(false);
  });

  test("incQty aumenta cantidad por id", () => {
    const cart = [{ id: "p1", nombre: "X", precio: 100, cantidad: 1 }];
    const next = Cart.incQty(cart, "p1");
    expect(next[0].cantidad).toBe(2);
  });

  test("decQty baja cantidad y elimina si llega a 0", () => {
    const cart = [{ id: "p1", nombre: "X", precio: 100, cantidad: 2 }];
    
    // De 2 a 1
    const next1 = Cart.decQty(cart, "p1");
    expect(next1[0].cantidad).toBe(1);

    // De 1 a 0 (eliminación)
    const next2 = Cart.decQty(next1, "p1");
    expect(next2).toHaveLength(0);

    // Intentar decrementar algo que no existe (cobertura de branch)
    const next3 = Cart.decQty(cart, "non-existent");
    expect(next3).toEqual(cart);
  });

  test("clearCart retorna siempre un array vacío", () => {
    expect(Cart.clearCart()).toEqual([]);
  });

});