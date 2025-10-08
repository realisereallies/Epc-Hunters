export function initMobileMenu() {
  const nav = document.getElementById("nav");
  const burger = document.getElementById("burger");
  const navClose = document.getElementById("navClose");

  if (!nav || !burger || !navClose) return;

  function openMenu() {
    nav.classList.add("is-open");
    document.body.classList.add("nav-open");
    document.body.style.overflow = "hidden";
  }

  function closeMenu() {
    nav.classList.remove("is-open");
    document.body.classList.remove("nav-open");
    document.body.style.overflow = "";
  }

  burger.addEventListener("click", openMenu);
  navClose.addEventListener("click", closeMenu);

  // Закрытие по клику на ссылку
  const navLinks = nav.querySelectorAll(".nav__link");
  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Закрытие по Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      closeMenu();
    }
  });
}
