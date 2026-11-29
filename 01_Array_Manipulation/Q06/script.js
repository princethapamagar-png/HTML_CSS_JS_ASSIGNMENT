const output = document.getElementById("output");
function show(value) {
  output.textContent += String(value) + "\n";
  console.log(value);
}
const students = ["Ram", "Sita", "Hari", "Gita", "Asha", "Bikash", "Nisha", "Rohan"];
const searchName = prompt("Enter a student name to search:");
if (students.includes((searchName || "").trim())) show("Student Found");
else show("Student Not Found");
