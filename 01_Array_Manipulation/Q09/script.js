const output = document.getElementById("output");
function show(value) {
  output.textContent += String(value) + "\n";
  console.log(value);
}
const subjects = ["English", "Math", "Science", "Computer", "Account"];
subjects[2] = "JavaScript";
show("Updated subjects: " + subjects.join(", "));
