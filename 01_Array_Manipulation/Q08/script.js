const output = document.getElementById("output");
function show(value) {
  output.textContent += String(value) + "\n";
  console.log(value);
}
const numbers = [12, 45, 7, 89, 23, 56, 10];
let largest = numbers[0];
for (let i = 1; i < numbers.length; i++) if (numbers[i] > largest) largest = numbers[i];
show("Largest Number: " + largest);
