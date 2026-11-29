const output = document.getElementById("output");
function show(value) {
  output.textContent += String(value) + "\n";
  console.log(value);
}
const languages = ["Python", "Java", "C", "C++"];
languages.unshift("JavaScript");
show("Updated languages: " + languages.join(", "));
