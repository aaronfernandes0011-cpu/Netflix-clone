// ==========================
// FAQ Accordion
// ==========================

const questions = document.querySelectorAll(".question");

questions.forEach((question) => {

    question.addEventListener("click", () => {

        const answer = question.nextElementSibling;

        // Close all other answers
        document.querySelectorAll(".answer").forEach((item) => {

            if (item !== answer) {
                item.style.display = "none";
            }

        });

        // Toggle current answer
        if (answer.style.display === "block") {
            answer.style.display = "none";
        } else {
            answer.style.display = "block";
        }

    });

});


// ==========================
// Movie Hover Effect
// ==========================

const movies = document.querySelectorAll(".movie-row img");

movies.forEach((movie) => {

    movie.addEventListener("mouseenter", () => {
        movie.style.transform = "scale(1.08)";
    });

    movie.addEventListener("mouseleave", () => {
        movie.style.transform = "scale(1)";
    });

});


// ==========================
// Hero Button Animation
// ==========================

const heroButton = document.querySelector(".email-box button");

if (heroButton) {

    heroButton.addEventListener("mouseenter", () => {
        heroButton.style.transform = "scale(1.05)";
    });

    heroButton.addEventListener("mouseleave", () => {
        heroButton.style.transform = "scale(1)";
    });

}


// ==========================
// Smooth Scroll
// ==========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// ==========================
// Welcome Message
// ==========================

window.addEventListener("load", () => {

    console.log("Welcome to Netflex!");

});