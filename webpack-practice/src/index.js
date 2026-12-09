import "./styles.css";
import { formatGreeting } from "./utils/greet";

const greetingEl = document.getElementById("greeting");
const countEl = document.getElementById("count");
const buttonEl = document.getElementById("increment-btn");

greetingEl.textContent = formatGreeting("Sireesha");

let count = 0;
buttonEl.addEventListener("click", () => {
  count += 1;
  countEl.textContent = String(count);
});
