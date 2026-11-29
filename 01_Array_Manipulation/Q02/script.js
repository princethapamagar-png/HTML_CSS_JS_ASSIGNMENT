const output = document.getElementById("output");
function show(value) {
  output.textContent += String(value) + "\n";
  console.log(value);
}
const fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];
const newFruit = prompt("Enter a new fruit name:");
if (newFruit && newFruit.trim()) fruits.push(newFruit.trim());
show("Updated fruits: " + fruits.join(", "));
