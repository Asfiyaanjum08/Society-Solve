
/* =================================
   SOCIETY SOLVE - ADMIN DASHBOARD
================================= */

document.addEventListener("DOMContentLoaded", () => {
  const table = document.getElementById("adminTable");

  // Run only on the admin page
  if (!table) return;

  const searchInput = document.getElementById("adminSearch");
  const statusFilter = document.getElementById("statusFilter");
  const categoryFilter = document.getElementById("categoryFilter");
  const seedBtn = document.getElementById("seedBtn");
  const refreshBtn = document.getElementById("refreshAdmin");
  const message = document.getElementById("adminMsg");

  const statuses = [
    "Pending",
    "Verified",
    "Assigned",
    "In Progress",
    "Resolved",
    "Rejected"
  ];

  function updateStats(complaints) {
    document.getElementById("aTotal").textContent = complaints.length;

    document.getElementById("aPending").textContent =
      complaints.filter(c => c.status === "Pending").length;

    document.getElementById("aProgress").textContent =
      complaints.filter(c => c.status === "In Progress").length;

    document.getElementById("aResolved").textContent =
      complaints.filter(c => c.status === "Resolved").length;
  }

  function renderComplaints() {
    const complaints = getComplaints();

    updateStats(complaints);

    const search = searchInput.value.toLowerCase().trim();
    const selectedStatus = statusFilter.value;
    const selectedCategory = categoryFilter.value;

    const filtered = complaints.filter(c => {
      const searchableText = [
        c.id,
        c.title,
        c.location,
        c.description,
        c.category
      ].join(" ").toLowerCase();

      return (
        searchableText.includes(search) &&
        (!selectedStatus || c.status === selectedStatus) &&
        (!selectedCategory || c.category === selectedCategory)
      );
    });

    if (filtered.length === 0) {
      table.innerHTML = `
        <tr>
          <td colspan="7" style="text-align:center;padding:25px">
            No complaints found.
          </td>
        </tr>
      `;
      return;
    }

    table.innerHTML = filtered.map(c => `
      <tr>
        <td>${escapeHTML(c.id)}</td>
        <td>${escapeHTML(c.title)}</td>
        <td>${escapeHTML(c.category)}</td>
        <td>${escapeHTML(c.location)}</td>
        <td>${escapeHTML(formatDate(c.date))}</td>
        <td>
          <span class="status ${getStatusClass(c.status)}">
            ${escapeHTML(c.status)}
          </span>
        </td>
        <td>
          <select class="admin-status-select"
                  data-id="${escapeHTML(c.id)}"
                  aria-label="Update status for ${escapeHTML(c.id)}">
            ${statuses.map(status => `
              <option value="${status}"
                ${c.status === status ? "selected" : ""}>
                ${status}
              </option>
            `).join("")}
          </select>
        </td>
      </tr>
    `).join("");
  }

  // Update complaint status
  table.addEventListener("change", event => {
    if (!event.target.classList.contains("admin-status-select")) return;

    const complaintId = event.target.dataset.id;
    const newStatus = event.target.value;

    const complaints = getComplaints();
    const complaint = complaints.find(c => c.id === complaintId);

    if (!complaint) return;

    complaint.status = newStatus;
    complaint.updatedAt = new Date().toISOString();

    saveComplaints(complaints);

    message.style.color = "#16a34a";
    message.textContent = `Complaint ${complaintId} updated to ${newStatus}.`;

    renderComplaints();
  });

  // Search and filters
  searchInput.addEventListener("input", renderComplaints);
  statusFilter.addEventListener("change", renderComplaints);
  categoryFilter.addEventListener("change", renderComplaints);

  // Refresh button
  refreshBtn.addEventListener("click", () => {
    renderComplaints();
    message.textContent = "Dashboard refreshed.";
  });

  // Add sample complaints
  seedBtn.addEventListener("click", () => {
    const complaints = getComplaints();

    const demoComplaints = [
      {
        id: "SSDEMO101",
        title: "Street light not working",
        category: "Street Light",
        location: "Main Gate",
        description: "Street light near the main gate is not working.",
        status: "Pending",
        date: new Date().toISOString(),
        userEmail: "demo@societysolve.com",
        userName: "Demo Resident"
      },
      {
        id: "SSDEMO102",
        title: "Water leakage",
        category: "Water",
        location: "Block A",
        description: "Water leakage near the building entrance.",
        status: "In Progress",
        date: new Date().toISOString(),
        userEmail: "demo@societysolve.com",
        userName: "Demo Resident"
      },
      {
        id: "SSDEMO103",
        title: "Garbage collection delay",
        category: "Waste Management",
        location: "Block B",
        description: "Garbage has not been collected.",
        status: "Resolved",
        date: new Date().toISOString(),
        userEmail: "demo@societysolve.com",
        userName: "Demo Resident"
      }
    ];

    const existingIds = new Set(complaints.map(c => c.id));

    const newComplaints = demoComplaints.filter(
      c => !existingIds.has(c.id)
    );

    saveComplaints([...complaints, ...newComplaints]);

    message.style.color = "#16a34a";
    message.textContent = `${newComplaints.length} demo complaints added.`;

    renderComplaints();
  });

  renderComplaints();
});
