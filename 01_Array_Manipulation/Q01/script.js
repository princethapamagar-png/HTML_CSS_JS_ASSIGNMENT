const output = document.getElementById("output");
function show(value) {
  output.textContent += String(value) + "\n";
  console.log(value);
}
const students = ["Ram", "Sita", "Hari", "Gita", "Asha"];
for (let i = 0; i < students.length; i++) show(students[i]);
