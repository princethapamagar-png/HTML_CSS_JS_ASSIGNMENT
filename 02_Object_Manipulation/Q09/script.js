const output = document.getElementById("output");
function show(value) {
  output.textContent += String(value) + "\n";
  console.log(value);
}
const student = { name: "Ram", age: 20, section: "A", address: "Kathmandu" };
const newAddress = prompt("Enter a new address:");
if (newAddress && newAddress.trim()) student.address = newAddress.trim();
show(JSON.stringify(student, null, 2));
