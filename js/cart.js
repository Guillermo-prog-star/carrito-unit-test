(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.CartCore = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  const STORAGE_KEY = "mini_shop_cart_v1";

  // --- Validaciones y Utilidades ---
  const isValidCartItem = (x) =>
    x &&
    typeof x === "object" &&
    typeof x.id === "string" &&
    typeof x.nombre === "string" &&
    typeof x.precio === "number" &&
    Number.isFinite(x.precio) &&
    typeof x.cantidad === "number" &&
    Number.isFinite(x.cantidad) &&
    x.cantidad >= 1;

  const sanitizeCart = (cart) => {
    if (!Array.isArray(cart)) return [];
    return cart
      .filter(isValidCartItem)
      .map((i) => ({
        id: i.id,
        nombre: i.nombre,
        precio: i.precio,
        cantidad: Math.floor(i.cantidad),
      }));
  };

  // --- Lógica de Negocio (Pura) ---
  const addToCart = (cart, product) => {
    const existing = cart.find((i) => i.id === product.id);
    if (!existing) {
      return [...cart, { id: product.id, nombre: product.nombre, precio: product.precio, cantidad: 1 }];
    }
    return incQty(cart, product.id);
  };

  const removeFromCart = (cart, productId) => cart.filter((i) => i.id !== productId);

  const clearCart = () => [];

  const calcSubtotal = (cart) => cart.reduce((acc, i) => acc + i.precio * i.cantidad, 0);

  const incQty = (cart, productId) =>
    cart.map((i) => (i.id === productId ? { ...i, cantidad: i.cantidad + 1 } : i));

  const decQty = (cart, productId) => {
    const item = cart.find((i) => i.id === productId);
    if (!item) return cart;
    if (item.cantidad <= 1) return removeFromCart(cart, productId);
    
    return cart.map((i) => (i.id === productId ? { ...i, cantidad: i.cantidad - 1 } : i));
  };

  // --- Persistencia ---
  const saveCart = (storage, cart) => {
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(cart));
      return true;
    } catch {
      return false;
    }
  };

  const loadCart = (storage) => {
    try {
      const raw = storage.getItem(STORAGE_KEY);
      if (!raw) return [];
      return sanitizeCart(JSON.parse(raw));
    } catch {
      return [];
    }
  };

  // --- Exportación Única ---
  return {
    STORAGE_KEY,
    sanitizeCart,
    addToCart,
    removeFromCart,
    incQty,
    decQty,
    clearCart,
    calcSubtotal,
    saveCart,
    loadCart,
  };
});