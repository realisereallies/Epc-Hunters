import "./style.scss";
import { initSlider } from "./modules/slider.js";
import { initMobileMenu } from "./modules/mobile-menu.js";
import { initModal } from "./modules/modal.js";

document.addEventListener("DOMContentLoaded", () => {
  initSlider();
  initMobileMenu();
  initModal();
});
