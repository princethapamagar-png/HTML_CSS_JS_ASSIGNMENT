const output = document.getElementById("output");
function show(value) {
  output.textContent += String(value) + "\n";
  console.log(value);
}
function findLargest(a, b) {
  if (a > b) show("Largest Number: " + a);
  else if (b > a) show("Largest Number: " + b);
  else show("Both numbers are equal.");
}
findLargest(25, 40);
