const hamburgerButtonShow = document.getElementById("hamburgerIcon");
const hamburgerButtonHide = document.getElementById("xButtonHamburger")

const hamburgerMenu = document.getElementById("hamburgerWrapper");

hamburgerMenu.style.display = "none";

hamburgerButtonShow.addEventListener("click", function () {
    hamburgerMenu.style.display = "flex";
});

hamburgerButtonHide.addEventListener("click", function () {
    hamburgerMenu.style.display = "none";
});