const output = document.getElementById("output");
function show(value) {
  output.textContent += String(value) + "\n";
  console.log(value);
}
function checkEvenOdd(number) {
  if (number % 2 === 0) show("Even Number");
  else show("Odd Number");
}
checkEvenOdd(7);
