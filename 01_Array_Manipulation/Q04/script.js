const output = document.getElementById("output");
function show(value) {
  output.textContent += String(value) + "\n";
  console.log(value);
}
const cities = ["Kathmandu", "Pokhara", "Lalitpur", "Biratnagar", "Butwal"];
cities.shift();
show("Remaining cities: " + cities.join(", "));
