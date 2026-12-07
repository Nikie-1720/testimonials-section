const cards = [...document.querySelectorAll(".testimonial-card")];
const count = document.getElementById("slideCount");
const prev = document.getElementById("prevBtn");
const next = document.getElementById("nextBtn");
let activeIndex = 0;

function updateCarousel(direction) {
  activeIndex = (activeIndex + direction + cards.length) % cards.length;
  // On smaller screens, bring the selected review into view. On desktop all cards remain visible.
  if (window.matchMedia("(max-width: 560px)").matches) {
    cards[activeIndex].scrollIntoView({ behavior: "smooth", block: "center" });
  } else {
    cards.forEach((card, index) => {
      card.classList.toggle("is-current", index === activeIndex);
    });
  }
  count.innerHTML = `${String(activeIndex + 1).padStart(2, "0")} <i>/</i> ${String(cards.length).padStart(2, "0")}`;
}

prev.addEventListener("click", () => updateCarousel(-1));
next.addEventListener("click", () => updateCarousel(1));
document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") updateCarousel(-1);
  if (event.key === "ArrowRight") updateCarousel(1);
});
