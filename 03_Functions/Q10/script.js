const output = document.getElementById("output");
function show(value) {
  output.textContent += String(value) + "\n";
  console.log(value);
}
const multiplyNumbers = (a, b) => a * b;
const result = multiplyNumbers(5, 4);
show("Multiplication: " + result);
