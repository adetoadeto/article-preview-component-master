const shareIcon = document.querySelector(".share-icon") as HTMLElement | null;
const socialsBox = document.querySelector(".socials-box") as HTMLElement | null;

if (shareIcon && socialsBox) {
    shareIcon.addEventListener("click", () => {
        socialsBox.classList.toggle("hidden")
    })
}