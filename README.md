🛒Mini Shop – Simulación de Carrito de Compras (Unit Testing + Cobertura)
📌 Descripción del Proyecto

Aplicación web desarrollada con HTML, CSS y JavaScript puro, que simula un carrito de compras frontend con:

Catálogo de productos en tarjetas (cards)

Agregar productos al carrito

Incremento automático de cantidad si el producto ya existe

Eliminación de productos

Cálculo dinámico de subtotal

Persistencia en LocalStorage

Pruebas unitarias con Jest

Medición de cobertura de código

Uso de jsdom para simular el DOM en pruebas

El proyecto aplica principios de programación funcional, separando claramente:

Lógica de negocio

Manipulación del DOM

Persistencia

🏗️ Estructura del Proyecto
carrito-unit-test/
│
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── app.js        → Controlador principal
│   ├── cart.js       → Lógica de negocio (pura)
│   └── ui.js         → Render DOM
│
├── tests/
│   ├── cart.test.js
│   └── dom.test.js
│
├── package.json
└── README.md
🚀 Cómo Ejecutar el Proyecto
▶ Ejecutar la aplicación

Opción 1 (más simple):

Abrir index.html directamente en el navegador.

Opción 2 (recomendado):

Instalar extensión Live Server en VS Code.

Click derecho en index.html → Open with Live Server.

🧪 Cómo Ejecutar las Pruebas
1️⃣ Instalar dependencias

En la raíz del proyecto:

npm install
2️⃣ Ejecutar pruebas
npm test
3️⃣ Generar reporte de cobertura
npm run coverage

Luego abrir en el navegador:

coverage/lcov-report/index.html
📊 ¿Cómo se mide la cobertura en JavaScript?

La cobertura se mide mediante herramientas que analizan:

Qué líneas fueron ejecutadas

Qué funciones fueron llamadas

Qué ramas condicionales fueron recorridas

Qué instrucciones fueron ejecutadas

En este proyecto usamos:

✅ Jest + Istanbul (integrado)

Jest incluye internamente Istanbul, que genera el reporte de cobertura automáticamente con:

jest --coverage
📈 Tipos de Cobertura
🔹 Functions

Porcentaje de funciones que fueron ejecutadas al menos una vez.

Ejemplo:
Si hay 10 funciones y se ejecutan 9 → 90%

🔹 Lines

Porcentaje de líneas ejecutadas.

Ejemplo:
Si el archivo tiene 100 líneas y se ejecutan 95 → 95%

🔹 Statements

Porcentaje de instrucciones ejecutadas.

Incluye:

Asignaciones

Expresiones

Retornos

🔹 Branches

Cobertura de ramas condicionales.

Ejemplo:

if (x > 0) {
  ...
} else {
  ...
}

Si solo se prueba el caso positivo, la cobertura de branches será 50%.

⚙ Configuración de Umbrales

En package.json:

"coverageThreshold": {
  "global": {
    "branches": 60,
    "functions": 60,
    "lines": 60,
    "statements": 60
  }
}

Esto obliga a que el proyecto tenga al menos 60% global.

Si no se cumple, Jest falla.

🧠 ¿Qué es jsdom?

jsdom es una implementación de DOM en Node.js.

Permite:

Simular document

Simular window

Renderizar HTML en memoria

Probar manipulación del DOM sin navegador real

En este proyecto se usa para probar:

UI.renderCart(cart, document);

Y validar:

Que se renderizan los ítems

Que se actualiza el subtotal

Que se oculta o muestra el mensaje “Carrito vacío”

Esto permite probar frontend sin abrir el navegador.

🧩 Principios de Programación Funcional Aplicados

Funciones puras:

addToCart

removeFromCart

calcSubtotal

sanitizeCart

Inmutabilidad:

Nunca se modifica el carrito original

Siempre se retorna un nuevo array

Separación clara:

cart.js → Lógica pura

ui.js → Render

app.js → Orquestación y efectos

Uso de:

map

filter

reduce

✅ Funcionalidades Implementadas

 Catálogo en cards

 Agregar productos

 Incrementar cantidad

 Eliminar productos

 Subtotal dinámico

 Persistencia con LocalStorage

 Restauración automática

 Interfaz responsive

 Pruebas unitarias

 Cobertura de código

 Prueba usando jsdom

🔍 Reflexión Técnica
Parte más difícil de cubrir:

Funciones relacionadas con LocalStorage.

Ramas de error (JSON inválido).

Validaciones internas (sanitizeCart).

Fue necesario:

Inyectar un storage falso (mock).

Simular JSON corrupto.

Probar casos alternativos para cubrir branches.

Parte más sencilla:

Funciones puras como calcSubtotal.

Operaciones con map, filter, reduce.

🎯 Conclusión

Este proyecto demuestra:

Desarrollo frontend sin frameworks

Separación profesional de responsabilidades

Aplicación real de programación funcional

Testing estructurado

Medición y control de calidad mediante cobertura

Cumple con los criterios técnicos del taller y aplica buenas prácticas de ingeniería de software.
