const button = document.querySelector("#play-button");
const message = document.querySelector("#message");

button.addEventListener("click", () => {
  message.textContent = "Your first recipe is ready! 🍳";
});
