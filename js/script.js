document.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.getElementById("taskInput");
  const dateInput = document.getElementById("dateInput");
  const addBtn = document.getElementById("addBtn");
  const deleteAllBtn = document.getElementById("deleteAllBtn");
  const filterBtn = document.getElementById("filterBtn");
  const taskTable = document.getElementById("taskTable");

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  let filterActive = false;

  function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  function getStatus(task) {
    const today = new Date().toISOString().split("T")[0];

    if (task.completed) return "Completed";
    if (task.date < today) return "Overdue";
    return "Pending";
  }

  function renderTasks() {
    taskTable.innerHTML = "";

    let filteredTasks = filterActive ? tasks.filter((task) => getStatus(task) === "Pending") : tasks;

    if (filteredTasks.length === 0) {
      taskTable.innerHTML = `
                <tr>
                    <td colspan="4" class="text-center p-6 text-slate-400">
                        No task found
                    </td>
                </tr>
            `;
      return;
    }

    filteredTasks.forEach((task, index) => {
      const status = getStatus(task);

      const row = document.createElement("tr");
      row.classList.add("border-t", "border-slate-700");

      row.innerHTML = `
                <td class="p-3 ${task.completed ? "line-through text-gray-400" : ""}">
                    ${task.text}
                </td>
                <td class="p-3">${task.date}</td>
                <td class="p-3">${status}</td>
                <td class="p-3 flex gap-2">
                    <button class="completeBtn bg-green-500 hover:bg-green-600 px-2 py-1 rounded">
                        ✔
                    </button>
                    <button class="deleteBtn bg-red-500 hover:bg-red-600 px-2 py-1 rounded">
                        ✖
                    </button>
                </td>
            `;

      // Complete Task
      row.querySelector(".completeBtn").addEventListener("click", () => {
        task.completed = !task.completed;
        saveTasks();
        renderTasks();
      });

      // Delete Task
      row.querySelector(".deleteBtn").addEventListener("click", () => {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
      });

      taskTable.appendChild(row);
    });
  }

  addBtn.addEventListener("click", () => {
    if (taskInput.value.trim() === "" || dateInput.value === "") {
      alert("Please fill task and date!");
      return;
    }

    tasks.push({
      text: taskInput.value.trim(),
      date: dateInput.value,
      completed: false,
    });

    saveTasks();
    renderTasks();

    taskInput.value = "";
    dateInput.value = "";
  });

  deleteAllBtn.addEventListener("click", () => {
    tasks = [];
    saveTasks();
    renderTasks();
  });

  filterBtn.addEventListener("click", () => {
    filterActive = !filterActive;
    renderTasks();
  });

  renderTasks();
});
