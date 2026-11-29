const output = document.getElementById("output");
function show(value) {
  output.textContent += String(value) + "\n";
  console.log(value);
}
let marks = [75, 45, 90, 32, 60];
show("Original marks: " + marks.join(", "));
marks.push(80);
show("After adding a mark: " + marks.join(", "));
marks.pop();
show("After removing the last mark: " + marks.join(", "));
let total = 0, passed = [], highest = marks[0], lowest = marks[0];
for (const mark of marks) {
  total += mark;
  if (mark > highest) highest = mark;
  if (mark < lowest) lowest = mark;
  if (mark >= 40) passed.push(mark);
}
show("Total Marks: " + total);
show("Average Marks: " + (total / marks.length).toFixed(2));
show("Highest Mark: " + highest);
show("Lowest Mark: " + lowest);
show("Passed students count: " + passed.length);
show("Passed marks: " + passed.join(", "));
show("Updated array: " + marks.join(", "));
