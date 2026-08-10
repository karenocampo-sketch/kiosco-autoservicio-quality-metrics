// Constantes de configuración (Buenas Prácticas SonarQube)
const TAX_RATE = 0.19;

// Base de Datos de Productos Principales
const PRODUCTS = [
  {
    id: 1,
    name: "Hamburguesa Doble",
    price: 18000,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=80",
  },
  {
    id: 2,
    name: "Papas Agrandadas",
    price: 6000,
    image:
      "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=500&auto=format&fit=crop&q=80",
  },
  {
    id: 3,
    name: "Gaseosa Helada 500ml",
    price: 4500,
    image:
      "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&auto=format&fit=crop&q=80",
  },
  {
    id: 4,
    name: "McFlurry / Helado",
    price: 7000,
    image:
      "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&auto=format&fit=crop&q=80",
  },
];

// Base de Datos de Adicionales / Extras
const EXTRAS = [
  {
    id: 101,
    name: "Tocineta Cronic",
    price: 3500,
    image:
      "https://images.unsplash.com/photo-1528607929212-2636ec44253e?w=500&auto=format&fit=crop&q=80",
  },
  {
    id: 102,
    name: "Queso Cheddar Extra",
    price: 2500,
    image:
      "https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=500&auto=format&fit=crop&q=80",
  },
  {
    id: 103,
    name: "Salsa Especial House",
    price: 1500,
    image:
      "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=500&auto=format&fit=crop&q=80",
  },
];

// Estado global inmutable de la sesión
let cart = [];
let selectedOrderType = "Restaurante";
let currentCustomerCode = "";

// Inicialización de la pantalla al cargar
document.addEventListener("DOMContentLoaded", () => {
  generateCustomerCode();
  renderMenu();
  renderExtras();
  updateSummary();
});

// Generar código único de cliente (Inmutable por el usuario)
function generateCustomerCode() {
  currentCustomerCode = "CLI-" + Math.floor(100 + Math.random() * 900);
  const codeDisplay = document.getElementById("customer-code-display");
  if (codeDisplay) {
    codeDisplay.innerText = currentCustomerCode;
  }
}

// Seleccionar tipo de pedido (En restaurante vs Para llevar)
function setOrderType(type) {
  selectedOrderType = type;
  const btnDineIn = document.getElementById("btn-dine-in");
  const btnTakeout = document.getElementById("btn-takeout");

  if (btnDineIn && btnTakeout) {
    if (type === "Restaurante") {
      btnDineIn.classList.add("active");
      btnTakeout.classList.remove("active");
    } else {
      btnTakeout.classList.add("active");
      btnDineIn.classList.remove("active");
    }
  }
}

// Renderizar Productos Principales
function renderMenu() {
  const grid = document.getElementById("products-grid");
  if (!grid) return;

  grid.innerHTML = PRODUCTS.map(
    (product) => `
        <div class="card">
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <h3>${product.name}</h3>
            <p class="price">$${product.price.toLocaleString()}</p>
            <button class="btn-add" onclick="addToCart(${product.id}, 'main')">Agregar</button>
        </div>
    `,
  ).join("");
}

// Renderizar Adicionales
function renderExtras() {
  const grid = document.getElementById("extras-grid");
  if (!grid) return;

  grid.innerHTML = EXTRAS.map(
    (extra) => `
        <div class="card card-extra">
            <img src="${extra.image}" alt="${extra.name}" class="product-img img-small">
            <h3>+ ${extra.name}</h3>
            <p class="price">$${extra.price.toLocaleString()}</p>
            <button class="btn-add btn-extra" onclick="addToCart(${extra.id}, 'extra')">+ Adicional</button>
        </div>
    `,
  ).join("");
}

// Agregar producto al carrito
function addToCart(itemId, type) {
  const list = type === "main" ? PRODUCTS : EXTRAS;
  const item = list.find((p) => p.id === itemId);
  if (!item) return;

  cart.push(item);
  renderCart();
  updateSummary();
}

// Renderizar Carrito
function renderCart() {
  const cartList = document.getElementById("cart-list");
  if (!cartList) return;

  if (cart.length === 0) {
    cartList.innerHTML = '<p class="empty-msg">Tu carrito está vacío</p>';
    return;
  }

  cartList.innerHTML = cart
    .map(
      (item) => `
        <div class="cart-item">
            <span>${item.name}</span>
            <span>$${item.price.toLocaleString()}</span>
        </div>
    `,
    )
    .join("");
}

// Calcular Totales
function calculateTotals() {
  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  return { subtotal, tax, total };
}

// Actualizar Totales en Pantalla
function updateSummary() {
  const { subtotal, tax, total } = calculateTotals();

  document.getElementById("subtotal-val").innerText =
    `$${subtotal.toLocaleString()}`;
  document.getElementById("tax-val").innerText = `$${tax.toLocaleString()}`;
  document.getElementById("total-val").innerText = `$${total.toLocaleString()}`;

  const checkoutBtn = document.getElementById("checkout-btn");
  if (checkoutBtn) {
    checkoutBtn.disabled = cart.length === 0;
  }
}

// Procesar Pedido y Abrir Factura
function processOrder() {
  if (cart.length === 0) return;

  const { subtotal, tax, total } = calculateTotals();

  // Llenar datos de la factura
  document.getElementById("ticket-code").innerText = currentCustomerCode;
  document.getElementById("ticket-type").innerText =
    `MODALIDAD: ${selectedOrderType.toUpperCase()}`;
  document.getElementById("t-subtotal").innerText =
    `$${subtotal.toLocaleString()}`;
  document.getElementById("t-tax").innerText = `$${tax.toLocaleString()}`;
  document.getElementById("t-total").innerText = `$${total.toLocaleString()}`;

  // Llenar la lista de la factura
  const ticketItemsList = document.getElementById("ticket-items");
  if (ticketItemsList) {
    ticketItemsList.innerHTML = cart
      .map(
        (item) => `
            <div class="ticket-row">
                <span>1x ${item.name}</span>
                <span>$${item.price.toLocaleString()}</span>
            </div>
        `,
      )
      .join("");
  }

  // Mostrar modal
  const modal = document.getElementById("invoice-modal");
  if (modal) {
    modal.style.display = "flex";
  }
}

// Cerrar Factura y Reiniciar Kiosco
function closeInvoice() {
  const modal = document.getElementById("invoice-modal");
  if (modal) {
    modal.style.display = "none";
  }

  // Reiniciar para el siguiente cliente
  cart = [];
  renderCart();
  updateSummary();
  generateCustomerCode(); // Genera un nuevo número para el siguiente cliente
}
