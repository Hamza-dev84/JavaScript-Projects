
let menuBar = document.querySelector(".menu-bar");
let navbar = document.querySelector("nav");
menuBar.addEventListener("click", () => {
    navbar.classList.toggle("active");
})