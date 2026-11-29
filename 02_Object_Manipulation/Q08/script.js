const output = document.getElementById("output");
function show(value) {
  output.textContent += String(value) + "\n";
  console.log(value);
}
const shoppingCart = { laptop: 80000, mouse: 1500, keyboard: 2500, headphones: 3000 };
let total = 0;
for (const item in shoppingCart) total += shoppingCart[item];
show("Total Price: " + total);
