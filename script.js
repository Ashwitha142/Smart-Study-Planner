// Elements
const taskInput = document.getElementById("task");
const deadlineInput = document.getElementById("deadline");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("tasks");
const progressFill = document.getElementById("progress-fill");
const progressText = document.getElementById("progress-text");

// Load tasks from Local Storage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Render tasks
function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "task";
    li.innerHTML = `
      <div>
        <span style="text-decoration:${task.completed ? 'line-through' : 'none'}">
          ${task.name}
        </span>
        <p class="deadline">Deadline: ${task.deadline || "No deadline"}</p>
      </div>
      <div class="actions">
        <button class="complete">${task.completed ? "Undo" : "Done"}</button>
        <button class="delete">Delete</button>
      </div>
    `;

    // Toggle complete
    li.querySelector(".complete").addEventListener("click", () => {
      tasks[index].completed = !tasks[index].completed;
      saveTasks();
    });

    // Delete task
    li.querySelector(".delete").addEventListener("click", () => {
      tasks.splice(index, 1);
      saveTasks();
    });

    taskList.appendChild(li);
  });

  updateProgress();
}

// Update progress bar
function updateProgress() {
  if (tasks.length === 0) {
    progressFill.style.width = "0%";
    progressText.textContent = "0% Completed";
    return;
  }
  const completed = tasks.filter(t => t.completed).length;
  const percent = Math.round((completed / tasks.length) * 100);
  progressFill.style.width = percent + "%";
  progressText.textContent = `${percent}% Completed`;
}

// Save tasks
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

// Add task
addTaskBtn.addEventListener("click", () => {
  const taskName = taskInput.value.trim();
  const deadline = deadlineInput.value;
  if (taskName === "") return alert("⚠️ Please enter a task!");

  tasks.push({ name: taskName, deadline: deadline, completed: false });
  taskInput.value = "";
  deadlineInput.value = "";
  saveTasks();
});

// Initial render
renderTasks();
