const output = document.getElementById("output");
function show(value) {
  output.textContent += String(value) + "\n";
  console.log(value);
}
const book = { title: "JavaScript Basics", author: "David", price: 500 };
book.publisher = "ABC Publication";
book.pages = 250;
show(JSON.stringify(book, null, 2));
