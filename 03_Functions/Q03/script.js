const output = document.getElementById("output");
function show(value) {
  output.textContent += String(value) + "\n";
  console.log(value);
}
function addNumbers(a, b) { show("Sum: " + (a + b)); }
addNumbers(10, 20);
