
/* =================================
   SOCIETY SOLVE - MAIN JAVASCRIPT
================================= */

const STORAGE_KEYS = {
  users: "ss_users",
  currentUser: "ss_current_user",
  complaints: "ss_complaints"
};

// Get stored data safely
function getData(key, fallback = []) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch (error) {
    console.error("Storage error:", error);
    return fallback;
  }
}

// Save data
function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

// Users
function getUsers() {
  return getData(STORAGE_KEYS.users, []);
}

function saveUsers(users) {
  saveData(STORAGE_KEYS.users, users);
}

// Current logged-in user
function getCurrentUser() {
  return getData(STORAGE_KEYS.currentUser, null);
}

function setCurrentUser(user) {
  saveData(STORAGE_KEYS.currentUser, user);
}

// Complaints
function getComplaints() {
  return getData(STORAGE_KEYS.complaints, []);
}

function saveComplaints(complaints) {
  saveData(STORAGE_KEYS.complaints, complaints);
}

// Generate complaint ID
function generateComplaintId() {
  return "SS" + Date.now().toString().slice(-7);
}

// Format date
function formatDate(date) {
  if (!date) return "-";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}

// Prevent HTML injection when displaying user input
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

// Status styling
function getStatusClass(status) {
  const value = String(status || "").toLowerCase();

  if (value === "pending") return "pending";
  if (value === "resolved") return "resolved";
  if (value === "rejected") return "rejected";
  if (value === "assigned") return "assigned";
  if (value === "verified") return "verified";

  return "progress";
}

// Logout
function logout() {
  localStorage.removeItem(STORAGE_KEYS.currentUser);
  window.location.href = "login.html";
}

// Connect logout buttons
document.addEventListener("DOMContentLoaded", () => {
  const logoutBtn = document.getElementById("logoutBtn");

  if (logoutBtn) {
    logoutBtn.addEventListener("click", logout);
  }

  // Mobile navigation toggle
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");

  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("show");
    });
  }
});
