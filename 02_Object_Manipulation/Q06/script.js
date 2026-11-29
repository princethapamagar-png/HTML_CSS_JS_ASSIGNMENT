const output = document.getElementById("output");
function show(value) {
  output.textContent += String(value) + "\n";
  console.log(value);
}
const user = { username: "admin", email: "admin@gmail.com", password: "12345" };
if ("email" in user) show("Email property exists");
else show("Email property does not exist");
