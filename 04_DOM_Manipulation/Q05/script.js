let count = 0;
const display = document.getElementById("count");
function updateCount() { display.textContent = count; }
document.getElementById("increment").addEventListener("click", () => { count++; updateCount(); });
document.getElementById("decrement").addEventListener("click", () => { count--; updateCount(); });
document.getElementById("reset").addEventListener("click", () => { count = 0; updateCount(); });
