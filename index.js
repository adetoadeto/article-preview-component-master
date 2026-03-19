var shareIcon = document.querySelector(".share-icon");
var socialsBox = document.querySelector(".socials-box");
if (shareIcon && socialsBox) {
    shareIcon.addEventListener("click", function () {
        socialsBox.classList.toggle("hidden");
    });
}
