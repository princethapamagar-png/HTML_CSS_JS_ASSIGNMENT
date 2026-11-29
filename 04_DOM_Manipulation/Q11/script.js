const form = document.getElementById("studentForm");
const tbody = document.querySelector("#recordsTable tbody");
const status = document.getElementById("status");
form.addEventListener("submit", event => {
  event.preventDefault();
  const student = {
    name: document.getElementById("studentName").value.trim(),
    roll: document.getElementById("rollNumber").value.trim(),
    section: document.getElementById("section").value.trim(),
    age: Number(document.getElementById("age").value),
    address: document.getElementById("address").value.trim(),
    phone: document.getElementById("phone").value.trim()
  };
  if (Object.values(student).some(value => value === "" || value === 0)) {
    status.textContent = "Please fill in all fields.";
    return;
  }
  if (student.age <= 0) {
    status.textContent = "Age must be greater than 0.";
    return;
  }
  const row = document.createElement("tr");
  [student.roll, student.name, student.section, student.age, student.address, student.phone].forEach(value => {
    const cell = document.createElement("td");
    cell.textContent = value;
    row.appendChild(cell);
  });
  const actionCell = document.createElement("td");
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.addEventListener("click", () => row.remove());
  actionCell.appendChild(deleteButton);
  row.appendChild(actionCell);
  tbody.appendChild(row);
  status.textContent = "Student added successfully!";
  form.reset();
});
document.getElementById("clearForm").addEventListener("click", () => {
  status.textContent = "Form cleared.";
});
