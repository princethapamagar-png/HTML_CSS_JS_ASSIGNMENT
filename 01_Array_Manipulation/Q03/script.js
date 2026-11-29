const output = document.getElementById("output");
function show(value) {
  output.textContent += String(value) + "\n";
  console.log(value);
}
const numbers = [10, 20, 30, 40, 50, 60];
numbers.pop();
show("Updated array: " + numbers.join(", "));
