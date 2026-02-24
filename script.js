
//  Theme Mode Toggle

const modeBtn = document.querySelector(".modebtn");

modeBtn.addEventListener("click", function () {

    if (document.body.classList.contains("dark")) {
        document.body.classList.remove("dark");
        modeBtn.textContent = "Dark";
    } else {
        document.body.classList.add("dark");
        modeBtn.textContent = "Light";
    }

});


// Show / Hide Products

const hideBtn = document.querySelector(".hidebtn");
const productGrid = document.querySelector(".grid");

hideBtn.addEventListener("click", function () {

    if (productGrid.style.display === "none") {
        productGrid.style.display = "grid";
        hideBtn.textContent = "Hide Products";
    } else {
        productGrid.style.display = "none";
        hideBtn.textContent = "Show Products";
    }

});


// Hero Text Change

const heroBtn = document.getElementById("hero-btn");
const heroHeading = document.querySelector(".h1");

heroBtn.addEventListener("click", function () {

    heroHeading.textContent = "Explore Our Latest Collection!";
});
