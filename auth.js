const passwordToggles = document.querySelectorAll(".password-toggle");

passwordToggles.forEach((button) => {
  button.addEventListener("click", () => {
    const input = button.parentElement.querySelector("input");
    const showPassword = input.type === "password";
    input.type = showPassword ? "text" : "password";
    button.textContent = showPassword ? "Hide" : "Show";
    button.setAttribute("aria-label", showPassword ? "Hide password" : "Show password");
  });
});

const loginForm = document.querySelector("#login-form");
if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = document.querySelector("#login-email").value.trim().toLowerCase();
    const password = document.querySelector("#login-password").value;
    const message = loginForm.querySelector(".auth-message");
    const savedProfile = JSON.parse(localStorage.getItem("19th-century-profile") || "null");

    if (!savedProfile) {
      message.textContent = "Create an account before signing in.";
      return;
    }

    if (savedProfile.email !== email) {
      message.textContent = "We couldn't find an account with that email.";
      return;
    }

    if (password.length < 6) {
      message.textContent = "Please enter your password.";
      return;
    }

    localStorage.setItem("19th-century-session", JSON.stringify({ name: savedProfile.name, email }));
    message.textContent = "Welcome back.";
    window.setTimeout(() => {
      window.location.href = "index.html";
    }, 450);
  });
}

const signupForm = document.querySelector("#signup-form");
if (signupForm) {
  signupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.querySelector("#signup-name").value.trim();
    const email = document.querySelector("#signup-email").value.trim().toLowerCase();
    const password = document.querySelector("#signup-password").value;
    const message = signupForm.querySelector(".auth-message");

    if (password.length < 6) {
      message.textContent = "Your password must contain at least 6 characters.";
      return;
    }

    const profile = { name, email };
    localStorage.setItem("19th-century-profile", JSON.stringify(profile));
    localStorage.setItem("19th-century-session", JSON.stringify(profile));
    message.textContent = "Your account is ready.";
    window.setTimeout(() => {
      window.location.href = "index.html";
    }, 450);
  });
}

const forgotLink = document.querySelector(".forgot-link");
if (forgotLink) {
  forgotLink.addEventListener("click", () => {
    const email = document.querySelector("#login-email").value.trim();
    const message = document.querySelector(".auth-message");
    message.textContent = email
      ? `Password reset instructions will be sent to ${email}.`
      : "Enter your email address, then request a reset.";
  });
}
