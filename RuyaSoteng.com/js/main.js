document.addEventListener("DOMContentLoaded", function () {
  const nav = document.querySelector("nav.container");
  if (!nav) return;
  const toggle = nav.querySelector(".nav-toggle");
  const links = nav.querySelectorAll(".nav-links a");

  toggle &&
    toggle.addEventListener("click", function () {
      const isOpen = nav.classList.toggle("open");
      // prevent background scrolling when menu is open
      document.body.classList.toggle("no-scroll", isOpen);
      // swap icon between bars and times
      const icon = toggle.querySelector("i");
      if (icon) {
        icon.classList.toggle("fa-bars", !isOpen);
        icon.classList.toggle("fa-times", isOpen);
      }
    });

  links.forEach(function (a) {
    a.addEventListener("click", function () {
      nav.classList.remove("open");
      document.body.classList.remove("no-scroll");
      const icon = toggle && toggle.querySelector("i");
      if (icon) {
        icon.classList.add("fa-bars");
        icon.classList.remove("fa-times");
      }
    });
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 768) {
      nav.classList.remove("open");
      document.body.classList.remove("no-scroll");
      const icon = toggle && toggle.querySelector("i");
      if (icon) {
        icon.classList.add("fa-bars");
        icon.classList.remove("fa-times");
      }
    }
  });
});
