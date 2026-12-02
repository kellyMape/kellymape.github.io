
// Mobile navigation

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    menuToggle.setAttribute(
        "aria-expanded",
        navLinks.classList.contains("active")
    );
});

// Close the menu after selecting a link

const links = document.querySelectorAll("#nav-links a");

links.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Update footer year

document.getElementById("year").textContent =
    new Date().getFullYear();
