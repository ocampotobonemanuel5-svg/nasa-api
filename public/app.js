const API_BASE = "/api";
const TOKEN_KEY = "jwt_token_api_sql";
const USER_KEY = "jwt_user_api_sql";

const registerForm = document.getElementById("register-form");
const loginForm = document.getElementById("login-form");
const productForm = document.getElementById("product-form");
const cancelEditButton = document.getElementById("cancel-edit");
const loadProductsButton = document.getElementById("load-products");
const logoutButton = document.getElementById("logout");
const tokenBox = document.getElementById("token-box");
const productsTable = document.getElementById("products-table");
const statusMessage = document.getElementById("status-message");
const sessionUser = document.getElementById("session-user");

const productIdInput = document.getElementById("product-id");
const productNameInput = document.getElementById("product-name");
const productDescriptionInput = document.getElementById("product-description");
const productPriceInput = document.getElementById("product-price");
const productStockInput = document.getElementById("product-stock");

function setStatus(message, isError = false) {
  statusMessage.textContent = message;
  statusMessage.style.color = isError ? "#8a3116" : "#1d2a2f";
}

function saveSession(token, user) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  renderSession();
}

function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  renderSession();
}

function getToken() {
  return localStorage.getItem(TOKEN_KEY) || "";
}

function getUser() {
  const stored = localStorage.getItem(USER_KEY);
  return stored ? JSON.parse(stored) : null;
}

function renderSession() {
  const token = getToken();
  const user = getUser();

  tokenBox.value = token || "Aun no hay token almacenado.";
  sessionUser.textContent = user
    ? `Sesion activa: ${user.nombre} (${user.email})`
    : "Sin sesion iniciada.";
}

async function apiFetch(path, options = {}) {
  const token = getToken();
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 401) {
      clearSession();
    }

    throw new Error(data.message || "Ocurrio un error en la solicitud.");
  }

  return data;
}

function resetProductForm() {
  productForm.reset();
  productIdInput.value = "";
}

function renderProducts(products) {
  if (!products.length) {
    productsTable.innerHTML = `
      <tr>
        <td colspan="6">No hay productos registrados.</td>
      </tr>
    `;
    return;
  }

  productsTable.innerHTML = products
    .map(
      (product) => `
        <tr>
          <td>${product.id}</td>
          <td>${product.nombre}</td>
          <td>${product.descripcion || ""}</td>
          <td>$${Number(product.precio).toLocaleString("es-CO")}</td>
          <td>${product.stock}</td>
          <td>
            <div class="table-actions">
              <button type="button" data-action="edit" data-id="${product.id}">Editar</button>
              <button type="button" class="secondary" data-action="delete" data-id="${product.id}">Eliminar</button>
            </div>
          </td>
        </tr>
      `
    )
    .join("");
}

async function restoreSession() {
  const token = getToken();

  if (!token) {
    return;
  }

  try {
    const response = await apiFetch("/auth/me", { method: "GET" });
    localStorage.setItem(USER_KEY, JSON.stringify(response.user));
    renderSession();
    await loadProducts();
  } catch (error) {
    clearSession();
    setStatus("La sesion guardada ya no es valida. Inicia sesion nuevamente.", true);
  }
}

async function loadProducts() {
  try {
    const products = await apiFetch("/productos", { method: "GET" });
    renderProducts(products);
    setStatus(`Productos cargados correctamente. Total: ${products.length}.`);
  } catch (error) {
    setStatus(error.message, true);
  }
}

async function fillProductForm(productId) {
  try {
    const product = await apiFetch(`/productos/${productId}`, { method: "GET" });
    productIdInput.value = product.id;
    productNameInput.value = product.nombre;
    productDescriptionInput.value = product.descripcion || "";
    productPriceInput.value = product.precio;
    productStockInput.value = product.stock;
    setStatus(`Producto ${product.id} listo para editar.`);
  } catch (error) {
    setStatus(error.message, true);
  }
}

registerForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const payload = {
    nombre: registerForm.nombre.value.trim(),
    email: registerForm.email.value.trim(),
    password: registerForm.password.value,
  };

  try {
    const response = await apiFetch("/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    registerForm.reset();
    setStatus(response.message);
  } catch (error) {
    setStatus(error.message, true);
  }
});

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const payload = {
    email: loginForm.email.value.trim(),
    password: loginForm.password.value,
  };

  try {
    const response = await apiFetch("/auth/login", {
      method: "POST",
      body: JSON.stringify(payload),
    });

    saveSession(response.token, response.user);
    loginForm.reset();
    setStatus("Sesion iniciada correctamente. Ya puedes usar el CRUD.");
    await loadProducts();
  } catch (error) {
    setStatus(error.message, true);
  }
});

productForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const payload = {
    nombre: productNameInput.value.trim(),
    descripcion: productDescriptionInput.value.trim(),
    precio: Number(productPriceInput.value),
    stock: Number(productStockInput.value),
  };

  const productId = productIdInput.value;
  const path = productId ? `/productos/${productId}` : "/productos";
  const method = productId ? "PUT" : "POST";

  try {
    const response = await apiFetch(path, {
      method,
      body: JSON.stringify(payload),
    });

    resetProductForm();
    setStatus(response.message);
    await loadProducts();
  } catch (error) {
    setStatus(error.message, true);
  }
});

productsTable.addEventListener("click", async (event) => {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  const { action, id } = button.dataset;

  if (action === "edit") {
    await fillProductForm(id);
    return;
  }

  if (action === "delete") {
    const confirmed = window.confirm("Deseas eliminar este producto?");

    if (!confirmed) {
      return;
    }

    try {
      const response = await apiFetch(`/productos/${id}`, { method: "DELETE" });
      setStatus(response.message);
      await loadProducts();
    } catch (error) {
      setStatus(error.message, true);
    }
  }
});

cancelEditButton.addEventListener("click", () => {
  resetProductForm();
  setStatus("Edicion cancelada.");
});

loadProductsButton.addEventListener("click", async () => {
  await loadProducts();
});

logoutButton.addEventListener("click", () => {
  clearSession();
  resetProductForm();
  productsTable.innerHTML = `
    <tr>
      <td colspan="6">Inicia sesion y carga los productos.</td>
    </tr>
  `;
  setStatus("Sesion cerrada correctamente.");
});

renderSession();

if (getToken()) {
  restoreSession();
}
