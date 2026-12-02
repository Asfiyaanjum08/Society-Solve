
/* =================================
   SOCIETY SOLVE - REPORT COMPLAINT
================================= */

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("reportForm");

  if (!form) return;

  form.addEventListener("submit", async event => {
    event.preventDefault();

    const currentUser = getCurrentUser();
    const message = document.getElementById("reportMsg");

    if (!currentUser) {
      message.textContent = "Please login before submitting a complaint.";
      message.style.color = "#dc2626";
      return;
    }

    const title = document.getElementById("reportTitle").value.trim();
    const category = document.getElementById("reportCategory").value;
    const location = document.getElementById("reportLocation").value.trim();
    const description = document.getElementById("reportDescription").value.trim();
    const imageInput = document.getElementById("reportImage");

    if (!title || !category || !location || !description) {
      message.textContent = "Please complete all required fields.";
      return;
    }

    let imageData = "";

    // Store small optional photos as data URLs.
    if (imageInput.files && imageInput.files[0]) {
      const file = imageInput.files[0];

      if (!file.type.startsWith("image/")) {
        message.textContent = "Please select a valid image.";
        return;
      }

      if (file.size > 1024 * 1024) {
        message.textContent = "Please upload an image smaller than 1 MB.";
        return;
      }

      try {
        imageData = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = () => reject(new Error("Image could not be read."));
          reader.readAsDataURL(file);
        });
      } catch (error) {
        message.textContent = "Unable to read the selected image.";
        return;
      }
    }

    const complaints = getComplaints();

    const complaint = {
      id: generateComplaintId(),
      title,
      category,
      location,
      description,
      image: imageData,
      status: "Pending",
      date: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      userEmail: currentUser.email,
      userName: currentUser.name
    };

    complaints.push(complaint);
    saveComplaints(complaints);

    message.style.color = "#16a34a";
    message.innerHTML = `
      Complaint submitted successfully!<br>
      Your Complaint ID is:
      <strong>${escapeHTML(complaint.id)}</strong>
    `;

    form.reset();
  });
});
