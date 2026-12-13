document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-toggle-password]").forEach((button) => {
        button.addEventListener("click", () => {
            const passwordInput = document.getElementById(button.dataset.togglePassword);
            const shouldShow = passwordInput.type === "password";
            passwordInput.type = shouldShow ? "text" : "password";
            button.textContent = shouldShow ? "Hide" : "Show";
            button.setAttribute("aria-label", `${shouldShow ? "Hide" : "Show"} password`);
        });
    });

    const signupForm = document.getElementById("signup-form");
    if (signupForm) {
        signupForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const fullName = document.getElementById("full-name").value.trim();
            const email = document.getElementById("signup-email").value.trim().toLowerCase();
            const password = document.getElementById("signup-password").value;
            const confirmPassword = document.getElementById("confirm-password").value;
            const message = document.getElementById("signup-message");
            const emailInput = document.getElementById("signup-email");

            message.textContent = "";
            if (!fullName || !email || !password || !confirmPassword) {
                message.textContent = "Please fill in every field.";
                return;
            }
            if (!emailInput.validity.valid) {
                message.textContent = "Enter a valid email address.";
                emailInput.focus();
                return;
            }
            if (password.length < 6) {
                message.textContent = "Your password must be at least 6 characters.";
                return;
            }
            if (password !== confirmPassword) {
                message.textContent = "Your passwords don't match. Please try again.";
                return;
            }

            let users;
            try {
                users = JSON.parse(localStorage.getItem(STORE_KEYS.users) || "[]");
            } catch (error) {
                message.textContent = "We couldn't access your saved accounts. Please check your browser storage and try again.";
                return;
            }
            if (!Array.isArray(users)) {
                message.textContent = "Saved account data is invalid. Please clear the site data and try again.";
                return;
            }
            if (users.some((user) => user && typeof user.email === "string" && user.email.toLowerCase() === email)) {
                message.textContent = "An account with this email already exists. Please log in instead.";
                emailInput.focus();
                return;
            }

            users.push({ fullName, email, password });
            try {
                localStorage.setItem(STORE_KEYS.users, JSON.stringify(users));
            } catch (error) {
                message.textContent = "Your account couldn't be saved. Please make space in your browser storage and try again.";
                return;
            }
            window.location.href = "login.html";
        });
    }

    const loginForm = document.getElementById("login-form");
    if (loginForm) {
        if (getCurrentUser()) window.location.replace("index.html");
        loginForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const email = document.getElementById("login-email").value.trim().toLowerCase();
            const password = document.getElementById("login-password").value;
            const message = document.getElementById("login-message");
            const emailInput = document.getElementById("login-email");
            message.textContent = "";

            if (!email || !password) {
                message.textContent = "Enter your email address and password.";
                return;
            }
            if (!emailInput.validity.valid) {
                message.textContent = "Enter a valid email address.";
                emailInput.focus();
                return;
            }

            let users;
            try {
                users = JSON.parse(localStorage.getItem(STORE_KEYS.users) || "[]");
            } catch (error) {
                message.textContent = "We couldn't access your saved accounts. Please check your browser storage and try again.";
                return;
            }
            const user = Array.isArray(users) ? users.find((account) => account && typeof account.email === "string" && account.email.toLowerCase() === email && account.password === password) : null;
            if (!user) {
                message.textContent = "That email and password don't match an account. Please try again.";
                return;
            }
            try {
                localStorage.setItem(STORE_KEYS.currentUser, JSON.stringify({ fullName: user.fullName, email: user.email }));
            } catch (error) {
                message.textContent = "We couldn't start your session. Please check your browser storage and try again.";
                return;
            }
            window.location.href = "index.html";
        });
    }
});
