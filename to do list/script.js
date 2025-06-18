function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskText = taskInput.value;

  if (taskText.trim() === "") return;

  const taskList = document.getElementById("taskList");

  const listItem = document.createElement("li");
  listItem.textContent = taskText;

  listItem.onclick = function () {
    listItem.remove(); // Click to remove
  };

  taskList.appendChild(listItem);
  taskInput.value = ""; // Clear input
}