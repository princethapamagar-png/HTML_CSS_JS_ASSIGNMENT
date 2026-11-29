const output = document.getElementById("output");
function show(value) {
  output.textContent += String(value) + "\n";
  console.log(value);
}
const mobile = { brand: "Samsung", model: "Galaxy A15", price: 25000, color: "Black" };
mobile.price = 30000;
mobile.color = "Blue";
show(JSON.stringify(mobile, null, 2));
