// ==========================================
// NETFLEX BROWSER PAGE JAVASCRIPT
// ==========================================

// Sticky Navbar on Scroll

// ==========================================
// NETFLEX BROWSER PAGE
// ==========================================

// Check Login
if (localStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "login.html";
}

// ==========================================
// SEARCH BOX
// ==========================================

const searchBox = document.getElementById("searchBox");

if (searchBox) {

    searchBox.addEventListener("keyup", function () {

        const value = this.value.toLowerCase();

        document.querySelectorAll(".movie-card").forEach(card => {

            const movieName = card.dataset.movie || "";

            if (movieName.toLowerCase().includes(value)) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

}

// ==========================================
// MOVIE CLICK
// ==========================================

const movieCards = document.querySelectorAll(".movie-card");

movieCards.forEach(card => {

    card.addEventListener("click", function () {

        const movieName = this.dataset.movie;

        // Save selected movie
        localStorage.setItem("selectedMovie", movieName);

        console.log("Selected Movie:", movieName);

        // Open Movie Page
        window.location.href = "movie.html";

    });

});

// ==========================================
// PROFILE DROPDOWN
// ==========================================

const profile = document.querySelector(".profile");

if (profile) {

    profile.addEventListener("mouseenter", function () {

        const dropdown = this.querySelector(".dropdown");

        if (dropdown) {
            dropdown.style.display = "block";
        }

    });

    profile.addEventListener("mouseleave", function () {

        const dropdown = this.querySelector(".dropdown");

        if (dropdown) {
            dropdown.style.display = "none";
        }

    });

}

// ==========================================
// SIGN OUT
// ==========================================

const signOut = document.querySelector('.dropdown a[href="index.html"]');

if (signOut) {

    signOut.addEventListener("click", function () {

        localStorage.removeItem("isLoggedIn");

        localStorage.removeItem("selectedMovie");

    });

}