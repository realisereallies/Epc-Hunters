export function initModal() {
  const modal = document.getElementById("modal");
  const infoBtn = document.getElementById("infoBtn");
  const modalClose = document.getElementById("modalClose");
  const modalOverlay = document.getElementById("modalOverlay");

  if (!modal || !infoBtn || !modalClose || !modalOverlay) return;

  function openModal() {
    modal.style.display = "flex";
    setTimeout(() => {
      modal.classList.add("is-open");
    }, 10);
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
    setTimeout(() => {
      modal.style.display = "none";
    }, 300);
  }

  infoBtn.addEventListener("click", openModal);
  modalClose.addEventListener("click", closeModal);
  modalOverlay.addEventListener("click", closeModal);

  // Закрытие по Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });
}
