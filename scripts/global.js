document.addEventListener("DOMContentLoaded", () => {
  AOS.init({
    duration: 700,
    once: true,
    easing: "ease-in-out",
  });
});

const header = document.getElementById("header");
const footer = document.getElementById("footer");

header.innerHTML = `
      <div
        class="flex justify-between items-center px-6 lg:px-10 py-4 max-w-7xl mx-auto"
      >
        <!-- LOGO -->
        <img class="w-18 sm:w-20 lg:w-24" src="./images/Logo.svg" alt="logo" />

        <!-- DESKTOP NAV -->
        <div class="hidden lg:flex gap-12 items-center font-[Jost]">
          <nav class="flex gap-8">
            <a class="lg:hover:text-[#145566] transition" href="index.html">Home</a>
            <a class="lg:hover:text-[#145566] transition" href="./services.html">Services</a>
            <a class="lg:hover:text-[#145566] transition" href="./amenities.html">Amenities</a>
            <a class="lg:hover:text-[#145566] transition" href="./locations.html">Location</a>
            <a class="lg:hover:text-[#145566] transition" href="./careers.html">Career</a>
          </nav>

          <button
            class="ml-4 bg-[#145566] transition lg:hover:bg-[#0f4452] lg:active:scale-95 text-white px-8 py-3 rounded-xl font-semibold"
          >
            <a href="./locations.html#contact"> Contact Us </a>
          </button>
        </div>
        <button id="menuBtn" class="lg:hidden relative z-50">
          <!-- HAMBURGER -->
          <svg
            id="hamburgerIcon"
            class="w-8 h-8"
            fill="none"
            stroke="black"
            viewBox="0 0 24 24"
          >
            <path stroke-width="1.5" d="M4 6h16M4 12h16M4 18h16" />
          </svg>

          <!-- CROSS -->
          <svg
            id="closeIcon"
            class="w-8 h-8 hidden"
            fill="none"
            stroke="black"
            viewBox="0 0 24 24"
          >
            <path stroke-width="1.5" d="M6 6l12 12M18 6l-12 12" />
          </svg>
        </button>
      </div>

      <!-- DROPDOWN MENU -->
      <div
        id="mobileMenu"
        class="hidden absolute top-full left-0 w-full bg-white shadow-md px-6 py-6 font-[Jost] lg:hidden"
      >
        <div class="flex flex-col gap-6">
          <a href="index.html">Home</a>
          <a href="./services.html">Services</a>
          <a href="./amenities.html">Amenities</a>
          <a href="./locations.html">Location</a>
          <a href="./careers.html">Career</a>
        </div>
      </div>`;

footer.innerHTML = `
     <!-- TOP FOOTER -->
      <div
        class="max-w-400 mx-auto p-10 sm:p-16 grid md:grid-cols-2 lg:grid-cols-3 gap-15"
      >
        <!-- LEFT -->
        <div class="w-full">
          <img
            class="max-w-50 xl:w-full"
            src="./images/white-logo.svg"
            alt="logo"
          />
          <p
            class="text-base min-[1701px]:text-[18px] text-white leading-6 xl:leading-10 mt-4 max-w-xs"
          >
            Where the care is crafted for you, and the kindness comes from the
            heart.
          </p>
        </div>

        <!-- MIDDLE -->
        <div class="w-full">
          <h3 class="font-semibold mb-6 text-[18px] min-[1701px]:text-[22px]">
            Quick Links
          </h3>
          <ul
            class="space-y-3 xl:space-y-5 text-base min-[1701px]:text-[18px] text-white"
          >
            <li class="hover:text-white cursor-pointer">
              <a class="lg:hover:text-red-500 transition" href="index.html">Home</a>
            </li>
            <li class="hover:text-white cursor-pointer">
              <a class="lg:hover:text-red-500 transition" href="./services.html">Services</a>
            </li>
            <li class="hover:text-white cursor-pointer">
              <a class="lg:hover:text-red-500 transition" href="./amenities.html">Amenities</a>
            </li>
            <li class="hover:text-white cursor-pointer">
              <a class="lg:hover:text-red-500 transition" href="./locations.html">Locations</a>
            </li>
            <li class="hover:text-white cursor-pointer">
              <a class="lg:hover:text-red-500 transition" href="./careers.html">Careers</a>
            </li>
          </ul>
        </div>

        <!-- RIGHT -->
        <div class="w-full">
          <h3 class="font-semibold mb-6 text-[18px] min-[1701px]:text-[22px]">
            Contact Us
          </h3>

          <div
            class="space-y-3 xl:space-y-5 text-base min-[1701px]:text-[18px] text-white"
          >
            <div>
              <p class="font-semibold text-white">Phone</p>
              <p>+1 (305) 912-9260</p>
            </div>

            <div>
              <p class="font-semibold text-white">Email</p>
              <p>info@ivyhealthcaregroup.com</p>
            </div>
          </div>

          <!-- SOCIAL -->
          <div class="mt-6">
            <p class="font-semibold text-[18px] min-[1701px]:text-[22px] mb-3">
              Follow us on:
            </p>

            <div class="flex gap-4">
              <a class="transition lg:hover:scale-105" href="#">
                <img src="./images/white-facebook.svg" />
              </a>
              <a class="transition lg:hover:scale-105" href="#">
                <img src="./images/white-twitter.svg" />
              </a>
              <a class="transition lg:hover:scale-105" href="#">
                <img src="./images/white-instagram.svg" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- BOTTOM BAR -->
      <div
        class="bg-gray-200 text-center text-sm sm:text-base xl:text-[18px] text-[#111111] py-6"
      >
        © 2021 ivyhealthcaregroup. All Rights Reserved
      </div>`;

const btn = document.getElementById("menuBtn");
const menu = document.getElementById("mobileMenu");
const hamburger = document.getElementById("hamburgerIcon");
const closeIcon = document.getElementById("closeIcon");

btn.addEventListener("click", () => {
  menu.classList.toggle("hidden");

  // toggle icons
  hamburger.classList.toggle("hidden");
  closeIcon.classList.toggle("hidden");
});
