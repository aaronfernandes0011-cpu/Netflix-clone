// =====================================
// NETFLEX SEARCH PAGE
// =====================================

// Check Login

if (localStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "login.html";
}

// =====================================
// Search Function
// =====================================

const searchInput = document.getElementById("searchInput");
const movieCards = document.querySelectorAll(".movie-card");

searchInput.addEventListener("keyup", function () {

    const value = searchInput.value.toLowerCase();

    movieCards.forEach((card) => {

        const movieName = card.dataset.name.toLowerCase();

        if (movieName.includes(value)) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

});

// =====================================
// Open Movie Page
// =====================================

movieCards.forEach((card, index) => {

    card.addEventListener("click", () => {

        localStorage.setItem("selectedMovie", index + 1);

        window.location.href = "movie.html";

    });

});

// =====================================
// Enter Key Search
// =====================================

searchInput.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        e.preventDefault();

        const value = searchInput.value.trim();

        if (value !== "") {

            alert("Searching for: " + value);

        }

    }

});

// =====================================
// No Results Message
// =====================================

const results = document.getElementById("searchResults");

const noResult = document.createElement("h2");

noResult.innerHTML = "No movies found.";

noResult.style.textAlign = "center";
noResult.style.marginTop = "40px";
noResult.style.display = "none";

results.after(noResult);

searchInput.addEventListener("keyup", function () {

    let visible = 0;

    movieCards.forEach((card) => {

        if (card.style.display !== "none") {

            visible++;

        }

    });

    if (visible === 0) {

        noResult.style.display = "block";

    } else {

        noResult.style.display = "none";

    }

});

// =====================================
// Search Button
// =====================================

document.getElementById("searchBtn").addEventListener("click", () => {

    searchInput.focus();

});

// =====================================
// End
// =====================================