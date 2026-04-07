const slider = document.getElementById("slider");
const slides = slider.children;
let index = 0;

document.getElementById("next").onclick = () => {
  if (index === slides.length - 1) return;
  index = (index + 1) % slides.length;
  slider.style.transform = `translateX(-${index * 100}%)`;
};

document.getElementById("prev").onclick = () => {
  if (index === 0) return;
  index = (index - 1 + slides.length) % slides.length;
  slider.style.transform = `translateX(-${index * 100}%)`;
};

const items = document.querySelectorAll(".accordion-item");

items.forEach((item) => {
  const header = item.querySelector(".accordion-header");
  const content = item.querySelector(".accordion-content");
  const icon = item.querySelector(".icon");

  header.addEventListener("click", () => {
    const isOpen = !content.classList.contains("hidden");

    items.forEach((i) => {
      i.querySelector(".accordion-content").classList.add("hidden");
      i.querySelector(".icon").classList.remove("rotate-180");
      i.classList.remove("bg-white", "text-black");
      i.classList.add("border-white");
    });

    if (!isOpen) {
      content.classList.remove("hidden");
      icon.classList.add("rotate-180");
      item.classList.add("bg-white", "text-black");
      item.classList.remove("border-white");
    }
  });
});
