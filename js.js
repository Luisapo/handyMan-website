const track = document.querySelector(".slider-track");
let slides = document.querySelectorAll(".slider-track img");

let slideWidth = window.innerWidth;
let index = 0;

// 🔁 Clone first slide and append it
const firstClone = slides[0].cloneNode(true);
track.appendChild(firstClone);

// Update slides NodeList
slides = document.querySelectorAll(".slider-track img");

let timeLeft = 3000;
function moveSlider() {
  index++;
  track.style.transition = "transform 600ms ease";
  track.style.transform = `translate3d(${-slideWidth * index}px, 0, 0)`;
}

// 🧠 When transition ends, reset invisibly
track.addEventListener("transitionend", () => {
  if (index === slides.length - 1) {
    track.style.transition = "none";
    track.style.transform = "translate3d(0px, 0, 0)";
    index = 0;
  }
});

let resizeTimeout;

window.addEventListener("resize", () => {
  // Pause slider while resizing
  clearInterval(sliderInterval);

  // Recalculate slide width
  slideWidth = window.innerWidth;

  // Keep ONLY the current slide visible
  track.style.transition = "none";
  track.style.transform = `translate3d(${-slideWidth * index}px, 0, 0)`;

  // Debounce resize end
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => {
    sliderInterval = setInterval(moveSlider, timeLeft);
  }, 300);
});

// ▶ autoplay
let sliderInterval = setInterval(moveSlider, timeLeft);

const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImage");
const closeBtn = document.querySelector(".close-btn");

const pics = document.querySelectorAll(
  ".floor1, .floor2, .floor3, .floor4, .floor5, .floor6, .door1, .door2, .door3, .door4, .wall1, .wall2, .wall3, .wall4, .wall5, .wall6, .wall7, .wall8, .wall9, .wall10, .wall11"
);

pics.forEach((pic) => {
  pic.addEventListener("click", () => {
    const bgImage = getComputedStyle(pic).backgroundImage;
    const imageUrl = bgImage.slice(5, -2);
    modalImg.src = imageUrl;
    modal.style.display = "block";
  });
});

closeBtn.onclick = () => (modal.style.display = "none");
modal.onclick = (e) => {
  if (e.target === modal) modal.style.display = "none";
};

const viewMoreBtn = document.querySelector(".view-more");
const extraWalls = document.querySelector(".extra-walls");

if (viewMoreBtn && extraWalls) {
  viewMoreBtn.addEventListener("click", () => {
    extraWalls.classList.remove("hidden");
    viewMoreBtn.style.display = "none";
  });
}

function scrollToSection(item) {
  const targetSelection = document.getElementById(item);
  targetSelection.scrollIntoView({ behavior: "smooth" });
}
