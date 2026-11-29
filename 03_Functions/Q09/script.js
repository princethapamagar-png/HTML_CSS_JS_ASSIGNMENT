const output = document.getElementById("output");
function show(value) {
  output.textContent += String(value) + "\n";
  console.log(value);
}
function calculateGrade(marks) {
  if (marks < 0 || marks > 100) return "Invalid marks";
  if (marks >= 90) return "A+";
  else if (marks >= 80) return "A";
  else if (marks >= 70) return "B";
  else if (marks >= 60) return "C";
  else if (marks >= 50) return "D";
  else return "F";
}
show("Student Grade: " + calculateGrade(85));
show("Another Grade: " + calculateGrade(45));
