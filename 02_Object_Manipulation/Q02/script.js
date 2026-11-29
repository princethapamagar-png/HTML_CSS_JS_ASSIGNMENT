const output = document.getElementById("output");
function show(value) {
  output.textContent += String(value) + "\n";
  console.log(value);
}
const employee = { name: "John", age: 25, salary: 30000, department: "IT" };
show("Employee Name: " + employee.name);
show("Salary: " + employee.salary);
