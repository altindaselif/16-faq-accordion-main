const questionButtons = document.querySelectorAll(".question-toggle-button");

questionButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    const container = button.closest(".question-container");

    const isActive = container.classList.toggle("active");

    clickedButton.setAttribute("aria-expanded", isActive);
  });
});
