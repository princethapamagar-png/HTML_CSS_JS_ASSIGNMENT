const output = document.getElementById("output");
function show(value) {
  output.textContent += String(value) + "\n";
  console.log(value);
}
function getStudentName() {
  return (prompt("Enter student name:") || "").trim();
}
function getMarks() {
  const marks = [];
  for (let i = 1; i <= 3; i++) {
    let value = Number(prompt("Enter marks for subject " + i + " (0-100):"));
    while (!Number.isFinite(value) || value < 0 || value > 100) {
      value = Number(prompt("Invalid marks. Enter subject " + i + " marks from 0 to 100:"));
    }
    marks.push(value);
  }
  return marks;
}
function calculateTotal(a, b, c) { return a + b + c; }
function calculatePercentage(total) { return (total / 300) * 100; }
function calculateGrade(percentage) {
  if (percentage >= 90) return "A+";
  if (percentage >= 80) return "A";
  if (percentage >= 70) return "B";
  if (percentage >= 60) return "C";
  if (percentage >= 50) return "D";
  return "F";
}
function checkResult(marks) { return marks.every(mark => mark >= 40) ? "PASS" : "FAIL"; }
function displayResult(name, marks, total, percentage, grade, result) {
  show("Student Name: " + name);
  marks.forEach((mark, index) => show("Subject " + (index + 1) + ": " + mark));
  show("Total Marks: " + total);
  show("Percentage: " + percentage.toFixed(2) + "%");
  show("Grade: " + grade);
  show("Result: " + result);
}
const name = getStudentName();
const marks = getMarks();
const total = calculateTotal(marks[0], marks[1], marks[2]);
const percentage = calculatePercentage(total);
displayResult(name, marks, total, percentage, calculateGrade(percentage), checkResult(marks));
