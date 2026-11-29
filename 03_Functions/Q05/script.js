const output = document.getElementById("output");
function show(value) {
  output.textContent += String(value) + "\n";
  console.log(value);
}
function calculateArea(length, width) { return length * width; }
const area = calculateArea(10, 5);
show("Area: " + area);
