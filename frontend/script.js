// Base URL of the Spring Boot backend
const API_BASE = "http://localhost:8080/api/medicines";

// State
let allMedicines = [];
let editingId = null;

// DOM elements
const form = document.getElementById("medicineForm");
const tableBody = document.getElementById("medicineTableBody");
const emptyState = document.getElementById("emptyState");
const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const cancelEditBtn = document.getElementById("cancelEditBtn");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const refreshBtn = document.getElementById("refreshBtn");
const toast = document.getElementById("toast");

// ---------- Init ----------
document.addEventListener("DOMContentLoaded", loadMedicines);
form.addEventListener("submit", handleSubmit);
cancelEditBtn.addEventListener("click", resetForm);
searchInput.addEventListener("input", applyFilters);
categoryFilter.addEventListener("change", applyFilters);
refreshBtn.addEventListener("click", loadMedicines);

// ---------- API calls ----------
async function loadMedicines() {
  try {
    const res = await fetch(API_BASE);
    if (!res.ok) throw new Error("Failed to fetch medicines");
    allMedicines = await res.json();
    renderTable(allMedicines);
    updateStats(allMedicines);
  } catch (err) {
    showToast(err.message || "Could not load medicines. Is the backend running?", "error");
  }
}

async function handleSubmit(e) {
  e.preventDefault();
  const payload = buildPayloadFromForm();

  try {
    let res;
    if (editingId) {
      res = await fetch(`${API_BASE}/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } else {
      res = await fetch(API_BASE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    }

    if (!res.ok) {
      const errBody = await res.json().catch(() => ({}));
      throw new Error(errBody.error || "Request failed");
    }

    showToast(editingId ? "Medicine updated" : "Medicine added", "success");
    resetForm();
    loadMedicines();
  } catch (err) {
    showToast(err.message, "error");
  }
}

async function deleteMedicine(id) {
  if (!confirm("Delete this medicine record?")) return;
  try {
    const res = await fetch(`${API_BASE}/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Delete failed");
    showToast("Medicine deleted", "success");
    loadMedicines();
  } catch (err) {
    showToast(err.message, "error");
  }
}

// ---------- Form helpers ----------
function buildPayloadFromForm() {
  return {
    name: document.getElementById("name").value.trim(),
    genericName: document.getElementById("genericName").value.trim(),
    manufacturer: document.getElementById("manufacturer").value.trim(),
    category: document.getElementById("category").value,
    batchNumber: document.getElementById("batchNumber").value.trim(),
    quantity: Number(document.getElementById("quantity").value),
    unitPrice: Number(document.getElementById("unitPrice").value),
    manufactureDate: document.getElementById("manufactureDate").value || null,
    expiryDate: document.getElementById("expiryDate").value,
    description: document.getElementById("description").value.trim(),
  };
}

function fillFormForEdit(med) {
  editingId = med.id;
  document.getElementById("name").value = med.name || "";
  document.getElementById("genericName").value = med.genericName || "";
  document.getElementById("manufacturer").value = med.manufacturer || "";
  document.getElementById("category").value = med.category || "Tablet";
  document.getElementById("batchNumber").value = med.batchNumber || "";
  document.getElementById("quantity").value = med.quantity ?? "";
  document.getElementById("unitPrice").value = med.unitPrice ?? "";
  document.getElementById("manufactureDate").value = med.manufactureDate || "";
  document.getElementById("expiryDate").value = med.expiryDate || "";
  document.getElementById("description").value = med.description || "";

  formTitle.textContent = "Edit Medicine";
  submitBtn.textContent = "Update Medicine";
  cancelEditBtn.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function resetForm() {
  form.reset();
  editingId = null;
  formTitle.textContent = "Add New Medicine";
  submitBtn.textContent = "Add Medicine";
  cancelEditBtn.classList.add("hidden");
}

// ---------- Rendering ----------
function renderTable(medicines) {
  tableBody.innerHTML = "";

  if (!medicines || medicines.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }
  emptyState.classList.add("hidden");

  const today = new Date();
  const in30Days = new Date();
  in30Days.setDate(today.getDate() + 30);

  medicines.forEach((med) => {
    const tr = document.createElement("tr");

    const expiry = med.expiryDate ? new Date(med.expiryDate) : null;
    let statusBadge = `<span class="badge ok">OK</span>`;
    if (expiry && expiry <= in30Days) {
      statusBadge = `<span class="badge expiring">Expiring soon</span>`;
    } else if (med.quantity <= 10) {
      statusBadge = `<span class="badge low">Low stock</span>`;
    }

    tr.innerHTML = `
      <td><strong>${escapeHtml(med.name)}</strong><br><small>${statusBadge}</small></td>
      <td>${escapeHtml(med.category || "-")}</td>
      <td>${escapeHtml(med.batchNumber || "-")}</td>
      <td>${med.quantity}</td>
      <td>$${Number(med.unitPrice).toFixed(2)}</td>
      <td>${med.expiryDate || "-"}</td>
      <td>${escapeHtml(med.manufacturer || "-")}</td>
      <td>
        <button class="btn small secondary" onclick='editMedicine(${med.id})'>Edit</button>
        <button class="btn small danger" onclick='deleteMedicine(${med.id})'>Delete</button>
      </td>
    `;
    tableBody.appendChild(tr);
  });
}

function updateStats(medicines) {
  const today = new Date();
  const in30Days = new Date();
  in30Days.setDate(today.getDate() + 30);

  document.getElementById("statTotal").textContent = medicines.length;
  document.getElementById("statLowStock").textContent =
    medicines.filter((m) => m.quantity <= 10).length;
  document.getElementById("statExpiring").textContent =
    medicines.filter((m) => m.expiryDate && new Date(m.expiryDate) <= in30Days).length;
}

function editMedicine(id) {
  const med = allMedicines.find((m) => m.id === id);
  if (med) fillFormForEdit(med);
}

// ---------- Filters ----------
function applyFilters() {
  const term = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;

  const filtered = allMedicines.filter((m) => {
    const matchesTerm = !term || m.name.toLowerCase().includes(term);
    const matchesCategory = !category || m.category === category;
    return matchesTerm && matchesCategory;
  });

  renderTable(filtered);
}

// ---------- Utilities ----------
function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str ?? "";
  return div.innerHTML;
}

let toastTimeout;
function showToast(message, type = "success") {
  clearTimeout(toastTimeout);
  toast.textContent = message;
  toast.className = `toast ${type}`;
  toastTimeout = setTimeout(() => toast.classList.add("hidden"), 3000);
}
