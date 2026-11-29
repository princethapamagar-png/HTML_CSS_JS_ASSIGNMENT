const output = document.getElementById("output");
function show(value) {
  output.textContent += String(value) + "\n";
  console.log(value);
}
function displayName(name) { show("Hello, " + name + "! Welcome to the class."); }
displayName("Ram");
