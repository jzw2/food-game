import "./style.css";

const app = document.querySelector<HTMLDivElement>("#app");

if (!app) {
  throw new Error("App root element was not found");
}

app.innerHTML = `
  <main>
    <p class="eyebrow">Welcome to</p>
    <h1>Food Game</h1>
    <p class="intro">A delicious game is cooking.</p>
    <button id="play-button" type="button">Start cooking</button>
    <p id="message" aria-live="polite"></p>
  </main>
`;

const button = document.querySelector<HTMLButtonElement>("#play-button");
const message = document.querySelector<HTMLParagraphElement>("#message");

if (!button || !message) {
  throw new Error("Game controls were not rendered");
}

button.addEventListener("click", () => {
  message.textContent = "Your first recipe is ready! 🍳";
});
