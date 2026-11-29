const output = document.getElementById("output");
function show(value) {
  output.textContent += String(value) + "\n";
  console.log(value);
}
const car = { brand: "Toyota", model: "Corolla", year: 2022, color: "White" };
delete car.color;
show(JSON.stringify(car, null, 2));
