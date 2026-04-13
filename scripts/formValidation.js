const form = document.getElementById("contactForm");
const subscribe = document.getElementById("subscribe");

// Form
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let isValid = true;

    const inputs = form.querySelectorAll("[data-required]");

    inputs.forEach((input) => {
      const error = input.nextElementSibling;
      const message = input.dataset.error;

      if (input.value.trim() === "") {
        error.classList.remove("hidden");
        error.textContent = message;
        error.classList.add("text-red-500");
        isValid = false;
      } else {
        error.classList.add("hidden");
      }
    });

    if (isValid) {
      alert("Thanks! We will contact you soon.");
      form.reset();
    }
  });
}

// Sign up
subscribe.addEventListener("click", () => {
  const input = document.getElementById("email");
  if (input.value === "") alert("Please enter your email.");
  else {
    alert("Submitted!");
    input.value = "";
  }
});
