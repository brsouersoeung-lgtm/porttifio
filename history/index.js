
// SELECT ELEMENTS

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// MOBILE MENU

menuBtn.addEventListener("click", function() {

    navLinks.classList.toggle("show");

    if (navLinks.classList.contains("show")) {
        menuBtn.innerHTML = "✕";
    } else {
        menuBtn.innerHTML = "☰";
    }

});

// CLOSE MENU AFTER CLICK

const links = document.querySelectorAll(".nav-links a");

links.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("show");
        menuBtn.innerHTML = "☰";

    });

});

// CURRENT YEAR

document.getElementById("year").innerText =
    new Date().getFullYear();

