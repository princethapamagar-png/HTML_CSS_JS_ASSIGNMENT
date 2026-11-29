const output = document.getElementById("output");
function show(value) {
  output.textContent += String(value) + "\n";
  console.log(value);
}
const student = { name: "Ram", rollNumber: 101, section: "A", age: 20, marks: 75, address: "Kathmandu" };
student.phoneNumber = prompt("Enter phone number:") || "";
const address = prompt("Enter new address:");
if (address && address.trim()) student.address = address.trim();
const newMarks = prompt("Enter updated marks:");
if (newMarks !== null && newMarks.trim() !== "" && !Number.isNaN(Number(newMarks))) student.marks = Number(newMarks);
show(student.marks >= 40 ? "Student Passed" : "Student Failed");
student.college = "ABC College";
delete student.age;
show("Contains rollNumber: " + ("rollNumber" in student));
for (const key in student) show(key + ": " + student[key]);
show("Final student object: " + JSON.stringify(student, null, 2));
