// SHREE LAKHAN SWEETS
// Basic website interactions

document.addEventListener("DOMContentLoaded", function () {

    // Smooth scrolling for navigation links
    const navigationLinks = document.querySelectorAll(
        '.nav-links a[href^="#"], .hero-buttons a[href^="#"]'
    );

    navigationLinks.forEach(function (link) {
        link.addEventListener("click", function (event) {
            const target = document.querySelector(
                link.getAttribute("href")
            );

            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

});
