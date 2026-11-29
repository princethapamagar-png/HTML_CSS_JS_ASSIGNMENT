const output = document.getElementById("output");
function show(value) {
  output.textContent += String(value) + "\n";
  console.log(value);
}
const product = { name: "Laptop", brand: "Dell", price: 80000, quantity: 5 };
for (const key in product) show(key + ": " + product[key]);
