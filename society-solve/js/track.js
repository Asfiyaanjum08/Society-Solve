
/* =================================
   SOCIETY SOLVE - TRACK COMPLAINT
================================= */

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("trackForm");

  if (!form) return;

  const result = document.getElementById("trackResult");
  const message = document.getElementById("trackMsg");

  form.addEventListener("submit", event => {
    event.preventDefault();

    const complaintId = document
      .getElementById("trackId")
      .value.trim()
      .toUpperCase();

    const complaints = getComplaints();

    const complaint = complaints.find(
      item => String(item.id).toUpperCase() === complaintId
    );

    if (!complaint) {
      result.innerHTML = "";
      message.style.color = "#dc2626";
      message.textContent = "Complaint not found. Please check your ID.";
      return;
    }

    const currentUser = getCurrentUser();

    // Residents can only view their own complaints.
    // Admins can view all complaints.
    if (
      currentUser &&
      currentUser.role !== "admin" &&
      complaint.userEmail !== currentUser.email
    ) {
      result.innerHTML = "";
      message.style.color = "#dc2626";
      message.textContent = "You are not authorised to view this complaint.";
      return;
    }

    message.textContent = "";

    result.innerHTML = `
      <div>
        <h3>${escapeHTML(complaint.title)}</h3>

        <p>
          <strong>Complaint ID:</strong>
          ${escapeHTML(complaint.id)}
        </p>

        <p>
          <strong>Category:</strong>
          ${escapeHTML(complaint.category)}
        </p>

        <p>
          <strong>Location:</strong>
          ${escapeHTML(complaint.location)}
        </p>

        <p>
          <strong>Description:</strong>
          ${escapeHTML(complaint.description)}
        </p>

        <p>
          <strong>Submitted:</strong>
          ${escapeHTML(formatDate(complaint.date))}
        </p>

        <p>
          <strong>Last Updated:</strong>
          ${escapeHTML(formatDate(complaint.updatedAt))}
        </p>

        <p>
          <strong>Status:</strong>
          <span class="status ${getStatusClass(complaint.status)}">
            ${escapeHTML(complaint.status)}
          </span>
        </p>

        ${complaint.image ? `
          <p><strong>Uploaded Photo:</strong></p>
          <img
            src="${complaint.image}"
            alt="Complaint attachment"
            style="max-width:100%;max-height:250px;border-radius:10px"
          >
        ` : ""}
      </div>
    `;
  });
});
