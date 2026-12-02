document.addEventListener("DOMContentLoaded", () => {
  const currentUser = getCurrentUser();

  if (!currentUser) {
    window.location.href = "login.html";
    return;
  }

  const welcomeUser = document.getElementById("welcomeUser");
  const userTotal = document.getElementById("userTotal");
  const userPending = document.getElementById("userPending");
  const userProgress = document.getElementById("userProgress");
  const userResolved = document.getElementById("userResolved");
  const userComplaints = document.getElementById("userComplaints");
  const dashboardMsg = document.getElementById("dashboardMsg");

  if (welcomeUser) {
    welcomeUser.textContent = `Welcome, ${currentUser.name}!`;
  }

  function renderDashboard() {
    const complaints = getComplaints().filter(
      complaint =>
        complaint.userEmail === currentUser.email
    );

    const pending = complaints.filter(c => c.status === "Pending").length;
    const progress = complaints.filter(
      c => ["In Progress", "Assigned", "Verified"].includes(c.status)
    ).length;
    const resolved = complaints.filter(
      c => c.status === "Resolved"
    ).length;

    if (userTotal) userTotal.textContent = complaints.length;
    if (userPending) userPending.textContent = pending;
    if (userProgress) userProgress.textContent = progress;
    if (userResolved) userResolved.textContent = resolved;

    if (!userComplaints) return;

    if (complaints.length === 0) {
      userComplaints.innerHTML =
        `<p class="empty-state">You haven't submitted any complaints yet.</p>`;
      return;
    }

    userComplaints.innerHTML = complaints
      .slice()
      .reverse()
      .map(complaint => `
        <div class="complaint-card">
          <h3>${escapeHTML(complaint.title)}</h3>
          <p><strong>ID:</strong> ${escapeHTML(complaint.id)}</p>
          <p><strong>Category:</strong> ${escapeHTML(complaint.category)}</p>
          <p><strong>Location:</strong> ${escapeHTML(complaint.location)}</p>
          <p><strong>Date:</strong> ${formatDate(complaint.date)}</p>
          <span class="status ${getStatusClass(complaint.status)}">
            ${escapeHTML(complaint.status)}
          </span>
          <p>
            <a href="track.html?id=${encodeURIComponent(complaint.id)}">
              Track Complaint
            </a>
          </p>
        </div>
      `)
      .join("");
  }

  renderDashboard();

  if (dashboardMsg) {
    dashboardMsg.textContent = "";
  }
});