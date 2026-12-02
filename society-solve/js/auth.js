
/* =================================
   SOCIETY SOLVE - AUTHENTICATION
================================= */

// Registration
const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("regName").value.trim();
    const phone = document.getElementById("regPhone").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const location = document.getElementById("regLocation").value.trim();
    const password = document.getElementById("regPassword").value;
    const confirmPassword = document.getElementById("regConfirm").value;
    const message = document.getElementById("registerMsg");

    if (password.length < 6) {
      message.textContent = "Password must contain at least 6 characters.";
      return;
    }

    if (password !== confirmPassword) {
      message.textContent = "Passwords do not match.";
      return;
    }

    const users = getUsers();

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
      message.textContent = "This email is already registered. Please login.";
      return;
    }

    const newUser = {
      id: "USER" + Date.now(),
      name,
      phone,
      email,
      location,
      password,
      role: "resident",
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    saveUsers(users);

    message.style.color = "#16a34a";
    message.textContent = "Registration successful! Redirecting to login...";

    registerForm.reset();

    setTimeout(() => {
      window.location.href = "login.html";
    }, 1200);
  });
}

// Login
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const message = document.getElementById("loginMsg");

    const users = getUsers();

    const user = users.find(
      account =>
        account.email === email &&
        account.password === password
    );

    if (!user) {
      message.style.color = "#dc2626";
      message.textContent = "Invalid email or password. Please register first.";
      return;
    }

    setCurrentUser(user);

    message.style.color = "#16a34a";
    message.textContent = "Login successful! Redirecting...";

    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 700);
  });
}
