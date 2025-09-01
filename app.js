const playButtons = document.querySelectorAll(".card__play");
const modal = document.getElementById("gameModal");
const modalClose = document.querySelector(".modal-close");
const modalIframe = document.querySelector(".modal-iframe");

// Abrir modal con el juego correspondiente
playButtons.forEach(button => {
  button.addEventListener("click", () => {
    const card = button.closest(".card");
    const gameUrl = card.dataset.game;
    modal.style.display = "flex";
    modalIframe.src = gameUrl;
  });
});

// Cerrar modal
modalClose.addEventListener("click", () => {
  modal.style.display = "none";
  modalIframe.src = "";
});

// Cerrar haciendo clic fuera del contenido
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
    modalIframe.src = "";
  }
});
