// ===============================
// NETFLEX LOGIN SCRIPT
// ===============================

// Select the login form
const loginForm = document.querySelector("form");

// Add submit event
loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get input values
    const email = loginForm.querySelector('input[type="email"]').value.trim();
    const password = loginForm.querySelector('input[type="password"]').value.trim();

    // Validation
    if (email === "" || password === "") {
        alert("Please enter both email and password.");
        return;
    }

    // Save user data in Local Storage
    localStorage.setItem("netflexUser", email);
    localStorage.setItem("isLoggedIn", "true");

    // Success message
    alert("Login Successful!");

    // Redirect to Browser Page
    window.location.href = "browser.html";

});


// ===============================
// Remember Me Checkbox
// ===============================

const remember = document.getElementById("remember");

remember.addEventListener("change", function () {

    if (remember.checked) {
        localStorage.setItem("rememberMe", "true");
    } else {
        localStorage.removeItem("rememberMe");
    }

});


// ===============================
// Auto Fill Email
// ===============================

window.onload = function () {

    if (localStorage.getItem("rememberMe") === "true") {

        const savedEmail = localStorage.getItem("netflexUser");

        if (savedEmail) {
            loginForm.querySelector('input[type="email"]').value = savedEmail;
            remember.checked = true;
        }

    }

};