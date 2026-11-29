const output = document.getElementById("output");
function show(value) {
  output.textContent += String(value) + "\n";
  console.log(value);
}
const student = { name: "Hari", age: 21, section: "B", marks: 85 };
if (student.marks >= 40) show("Student Passed");
else show("Student Failed");
