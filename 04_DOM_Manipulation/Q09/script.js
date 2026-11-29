document.getElementById("registrationForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const message = document.getElementById("message");
  if (!name || !email || !password) message.textContent = "All fields are required.";
  else if (name.length < 3) message.textContent = "Name must contain at least 3 characters.";
  else if (!email.includes("@")) message.textContent = "Email must contain @.";
  else if (password.length < 6) message.textContent = "Password must contain at least 6 characters.";
  else message.textContent = "Registration Successful!";
});
