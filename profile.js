// ==========================================
// NETFLEX PROFILE PAGE
// ==========================================

// Check Login
if (localStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "login.html";
}

// ==========================================
// Load User Information
// ==========================================

const username = document.getElementById("username");
const email = document.getElementById("email");
const movieCount = document.getElementById("movieCount");

const storedName = localStorage.getItem("netflexName");
const storedEmail = localStorage.getItem("netflexUser");

if (storedName) {
    username.textContent = storedName;
}

if (storedEmail) {
    email.textContent = storedEmail;
}

// ==========================================
// Display My List Count
// ==========================================

const myList = JSON.parse(localStorage.getItem("myList")) || [];

movieCount.textContent = myList.length;

// ==========================================
// Change Password
// ==========================================

const changePasswordBtn = document.getElementById("changePassword");

changePasswordBtn.addEventListener("click", () => {

    const currentPassword = prompt("Enter your current password:");

    const savedPassword = localStorage.getItem("netflexPassword");

    if (currentPassword !== savedPassword) {

        alert("Incorrect current password.");
        return;

    }

    const newPassword = prompt("Enter your new password:");

    if (!newPassword || newPassword.length < 6) {

        alert("Password must be at least 6 characters.");
        return;

    }

    const confirmPassword = prompt("Confirm your new password:");

    if (newPassword !== confirmPassword) {

        alert("Passwords do not match.");
        return;

    }

    localStorage.setItem("netflexPassword", newPassword);

    alert("Password changed successfully.");

});

// ==========================================
// Logout
// ==========================================

const logoutBtn = document.getElementById("logout");

logoutBtn.addEventListener("click", () => {

    if (confirm("Are you sure you want to logout?")) {

        localStorage.removeItem("isLoggedIn");

        window.location.href = "index.html";

    }

});

// ==========================================
// Welcome Message
// ==========================================

console.log("Welcome to your Netflex Profile");

// ==========================================
// Auto Save Settings
// ==========================================

const languageSelect = document.querySelectorAll("select")[0];
const qualitySelect = document.querySelectorAll("select")[1];
const autoplay = document.querySelector('input[type="checkbox"]');

// Load saved settings
if (localStorage.getItem("language")) {
    languageSelect.value = localStorage.getItem("language");
}

if (localStorage.getItem("quality")) {
    qualitySelect.value = localStorage.getItem("quality");
}

if (localStorage.getItem("autoplay")) {
    autoplay.checked = localStorage.getItem("autoplay") === "true";
}

// Save settings
languageSelect.addEventListener("change", () => {
    localStorage.setItem("language", languageSelect.value);
});

qualitySelect.addEventListener("change", () => {
    localStorage.setItem("quality", qualitySelect.value);
});

autoplay.addEventListener("change", () => {
    localStorage.setItem("autoplay", autoplay.checked);
});

// ==========================================
// End
// ==========================================