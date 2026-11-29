const output = document.getElementById("output");
function show(value) {
  output.textContent += String(value) + "\n";
  console.log(value);
}
function greet() { show("Welcome to JavaScript Programming!"); }
greet();
