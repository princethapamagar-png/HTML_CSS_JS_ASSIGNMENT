const output = document.getElementById("output");
function show(value) {
  output.textContent += String(value) + "\n";
  console.log(value);
}
const student = { name: "Ram", age: 20, section: "A", course: "JavaScript" };
for (const key in student) show(key + ": " + student[key]);
