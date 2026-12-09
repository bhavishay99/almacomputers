const galleryImages = [
  "images/alma.jpg",
  "images/alma1.jpg",
  "images/alma2.jpg",
  "images/alma3.avif",
  "images/alma4.jpg",
  "images/alma5.avif",
  "images/alma6.jpg",
  "images/alma7.avif"
];

let currentIndex = 0;

const reflectBox = document.getElementById("interactiveReflectBox");
const activeImg = document.getElementById("activeGalleryImg");
const mirrorImg = document.getElementById("mirrorGalleryImg");
const counterText = document.getElementById("imageCounter");
const nextBtn = document.getElementById("nextImageBtn");

function showNextImage() {
  currentIndex = (currentIndex + 1) % galleryImages.length;
  const nextSrc = galleryImages[currentIndex];

  activeImg.src = nextSrc;
  mirrorImg.src = nextSrc;
  counterText.textContent =
    "Image " +
    (currentIndex + 1) +
    " of " +
    galleryImages.length +
    " — Click or touch image for next";
}

if (reflectBox) {
  reflectBox.addEventListener("click", showNextImage);
  reflectBox.addEventListener("keydown", function (event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      showNextImage();
    }
  });
}

if (nextBtn) {
  nextBtn.addEventListener("click", showNextImage);
}