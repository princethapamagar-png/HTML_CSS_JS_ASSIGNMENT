document.querySelectorAll("button[data-color]").forEach(button => {
  button.addEventListener("click", () => {
    document.getElementById("message").style.backgroundColor = button.dataset.color;
  });
});
