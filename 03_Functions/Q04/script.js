const output = document.getElementById("output");
function show(value) {
  output.textContent += String(value) + "\n";
  console.log(value);
}
function findSquare(number) { show("Square: " + (number * number)); }
findSquare(5);
