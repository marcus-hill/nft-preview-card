const imageContainer = document.getElementById("card__image-container");
const imageWrapper = document.getElementById("card__image-wrapper");
const viewIcon = document.getElementById("card__view-icon");

imageContainer.addEventListener("mouseenter", () => {
  viewIcon.style.display = "inline";
  imageWrapper.classList.add("card__image-wrapper--overlay-active");
});

imageContainer.addEventListener("mouseleave", () => {
  viewIcon.style.display = "none";
  imageWrapper.classList.remove("card__image-wrapper--overlay-active");
});
