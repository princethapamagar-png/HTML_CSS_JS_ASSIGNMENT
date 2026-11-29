document.getElementById("addItem").addEventListener("click", () => {
  const input = document.getElementById("itemInput");
  const value = input.value.trim();
  if (!value) return alert("Please enter an item.");
  const li = document.createElement("li");
  li.textContent = value;
  document.getElementById("itemList").appendChild(li);
  input.value = "";
  input.focus();
});
