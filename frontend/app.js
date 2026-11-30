// Si abres el frontend desde el mismo servidor Express (http://localhost:3000), puedes usar '/api/v1'
const API_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
  ? 'http://localhost:3000/api/v1'
  : 'https://pc-store-wbxg.onrender.com/api/v1'; // Cambia esta URL cuando despliegues el nuevo backend en Render

let currentCategory = '';
let cachedItems = [];

const formatCOP = (value) =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(value);

const formatCategoryLabel = (cat) => (cat === 'bicicletas-bmx' ? 'Bicicleta BMX' : 'Patineta');

// --- LISTAR ---
async function loadPatinetas(category = '') {
  currentCategory = category;
  const endpoint = category ? `${API_URL}/patineta?category=${category}` : `${API_URL}/patineta`;
  const res = await fetch(endpoint);
  cachedItems = await res.json();

  const grid = document.getElementById('patinetasGrid');
  if (!cachedItems.length) {
    grid.innerHTML = '<p class="empty-msg">No hay patinetas ni bicicletas BMX registradas en esta categoría.</p>';
    return;
  }

  grid.innerHTML = cachedItems
    .map(
      (item) => `
      <article class="patineta-card">
        <div>
          <span class="badge ${item.category}">${formatCategoryLabel(item.category)}</span>
          <h3 style="margin-top: 0.5rem;">${item.name}</h3>
          <ul class="specs-list">
            ${item.brand ? `<li><strong>Marca:</strong> ${item.brand}</li>` : ''}
            ${item.wheelSize ? `<li><strong>Rueda:</strong> ${item.wheelSize}</li>` : ''}
            ${item.material ? `<li><strong>Material:</strong> ${item.material}</li>` : ''}
          </ul>
        </div>
        <div>
          <div class="patineta-price" style="margin-bottom: 0.75rem;">${formatCOP(item.price)}</div>
          <div class="patineta-actions">
            <button class="btn-edit" onclick="startEdit('${item._id}')">Editar</button>
            <button class="btn-delete" onclick="deletePatineta('${item._id}')">Eliminar</button>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

// --- CREAR O ACTUALIZAR ---
document.getElementById('patinetaForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const editId = document.getElementById('editIdInput').value;
  const payload = {
    name: document.getElementById('nameInput').value.trim(),
    price: Number(document.getElementById('priceInput').value),
    category: document.getElementById('categoryInput').value,
    brand: document.getElementById('brandInput').value.trim() || undefined,
    wheelSize: document.getElementById('wheelSizeInput').value.trim() || undefined,
    material: document.getElementById('materialInput').value.trim() || undefined,
  };

  const url = editId ? `${API_URL}/patineta/${editId}` : `${API_URL}/patineta`;
  const method = editId ? 'PUT' : 'POST';

  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (res.ok) {
    resetForm();
    loadPatinetas(currentCategory);
  } else {
    const err = await res.json();
    alert(err.message || 'Error al guardar');
  }
});

// --- MODO EDICIÓN ---
function startEdit(id) {
  const item = cachedItems.find((p) => p._id === id);
  if (!item) return;

  document.getElementById('editIdInput').value = item._id;
  document.getElementById('nameInput').value = item.name;
  document.getElementById('priceInput').value = item.price;
  document.getElementById('categoryInput').value = item.category;
  document.getElementById('brandInput').value = item.brand || '';
  document.getElementById('wheelSizeInput').value = item.wheelSize || '';
  document.getElementById('materialInput').value = item.material || '';

  document.getElementById('formTitle').textContent = `Editando: ${item.name}`;
  document.getElementById('submitBtn').textContent = 'Actualizar';
  document.getElementById('cancelEditBtn').classList.remove('hidden');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetForm() {
  document.getElementById('patinetaForm').reset();
  document.getElementById('editIdInput').value = '';
  document.getElementById('formTitle').textContent = 'Agregar Patineta o Bicicleta BMX';
  document.getElementById('submitBtn').textContent = 'Guardar';
  document.getElementById('cancelEditBtn').classList.add('hidden');
}

document.getElementById('cancelEditBtn').addEventListener('click', resetForm);

// --- ELIMINAR ---
async function deletePatineta(id) {
  if (!confirm('¿Eliminar este registro del catálogo?')) return;
  const res = await fetch(`${API_URL}/patineta/${id}`, { method: 'DELETE' });
  if (res.ok) {
    if (document.getElementById('editIdInput').value === id) resetForm();
    loadPatinetas(currentCategory);
  }
}

// --- FILTROS ---
document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    loadPatinetas(btn.dataset.category);
  });
});

// Inicializar
loadPatinetas();