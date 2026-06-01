// =========================
// DOM ELEMENTS SELECT KAR RAHE HAIN
// =========================

// Form aur input field
const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");

// Task list aur counters
const todoList = document.getElementById("todoList");
const pendingCount = document.getElementById("pendingCount");
const completedCount = document.getElementById("completedCount");
const emptyMessage = document.getElementById("emptyMessage");

// Edit modal elements
const editModal = document.getElementById("editModal");
const editInput = document.getElementById("editInput");
const saveEdit = document.getElementById("saveEdit");
const cancelEdit = document.getElementById("cancelEdit");

// Dark mode button
const themeToggle = document.getElementById("themeToggle");

// =========================
// LOCAL STORAGE SE TASKS LOAD KAR RAHE HAIN
// =========================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let editTaskId = null;

// =========================
// TASKS LOCAL STORAGE ME SAVE KARNE KA FUNCTION
// =========================

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// =========================
// TASKS UI ME SHOW KARNE KA FUNCTION
// =========================

function renderTasks() {
  // Purani list remove kar do
  todoList.innerHTML = "";

  // Har task ko list me add karo
  tasks.forEach(task => {
    const li = document.createElement("li");
    li.className = "todo-item";

    li.innerHTML = `
      <div class="todo-left">
        <!-- Complete / Incomplete Checkbox -->
        <input 
          type="checkbox" 
          ${task.completed ? "checked" : ""} 
          onchange="toggleTask(${task.id})"
        />

        <!-- Task Text -->
        <span class="todo-text ${task.completed ? "completed-text" : ""}">
          ${task.text}
        </span>
      </div>

      <!-- Edit aur Delete Buttons -->
      <div class="actions">
        <button class="edit-btn" onclick="openEditModal(${task.id})">
          Edit
        </button>

        <button class="delete-btn" onclick="deleteTask(${task.id})">
          Delete
        </button>
      </div>
    `;

    todoList.appendChild(li);
  });

  // Counters update karo
  updateCounters();

  // Agar task nahi hai to message show karo
  emptyMessage.style.display =
    tasks.length === 0 ? "block" : "none";
}

// =========================
// NAYA TASK ADD KARNE KA FUNCTION
// =========================

todoForm.addEventListener("submit", function (e) {
  e.preventDefault();

  // Input ki value lo
  const taskText = todoInput.value.trim();

  // Empty task allow nahi
  if (taskText === "") return;

  // Naya task object
  const newTask = {
    id: Date.now(), // unique id
    text: taskText,
    completed: false
  };

  // Array me add karo
  tasks.push(newTask);

  // LocalStorage update
  saveTasks();

  // UI update
  renderTasks();

  // Input clear karo
  todoInput.value = "";
});

// =========================
// TASK COMPLETE / INCOMPLETE TOGGLE
// =========================

function toggleTask(id) {
  tasks = tasks.map(task => {
    if (task.id === id) {
      return {
        ...task,
        completed: !task.completed
      };
    }

    return task;
  });

  saveTasks();
  renderTasks();
}

// =========================
// TASK DELETE KARNE KA FUNCTION
// =========================

function deleteTask(id) {

  // Confirmation prompt
  const confirmDelete = confirm(
    "Are you sure you want to delete this task?"
  );

  if (confirmDelete) {
    // Task remove karo
    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    renderTasks();
  }
}

// =========================
// EDIT MODAL OPEN KARNE KA FUNCTION
// =========================

function openEditModal(id) {

  // Selected task find karo
  const task = tasks.find(task => task.id === id);

  editTaskId = id;

  // Current task text modal me show karo
  editInput.value = task.text;

  // Modal open
  editModal.classList.add("show");
}

// =========================
// EDITED TASK SAVE KARNE KA FUNCTION
// =========================

saveEdit.addEventListener("click", function () {

  const updatedText = editInput.value.trim();

  // Empty value allow nahi
  if (updatedText === "") {
    alert("Task cannot be empty.");
    return;
  }

  // Task update karo
  tasks = tasks.map(task => {
    if (task.id === editTaskId) {
      return {
        ...task,
        text: updatedText
      };
    }

    return task;
  });

  saveTasks();
  renderTasks();

  // Modal close
  closeModal();
});

// Cancel button
cancelEdit.addEventListener("click", closeModal);

// =========================
// MODAL CLOSE FUNCTION
// =========================

function closeModal() {
  editModal.classList.remove("show");
  editTaskId = null;
}

// =========================
// PENDING & COMPLETED COUNTERS UPDATE
// =========================

function updateCounters() {

  // Completed tasks count
  const completed = tasks.filter(
    task => task.completed
  ).length;

  // Pending tasks count
  const pending = tasks.length - completed;

  completedCount.textContent = completed;
  pendingCount.textContent = pending;
}

// =========================
// DARK MODE TOGGLE
// =========================

themeToggle.addEventListener("click", function () {

  document.body.classList.toggle("dark");

  const isDark =
    document.body.classList.contains("dark");

  // Theme save in localStorage
  localStorage.setItem(
    "theme",
    isDark ? "dark" : "light"
  );

  // Icon change
  themeToggle.textContent =
    isDark ? "☀️" : "🌙";
});

// =========================
// SAVED THEME LOAD KARNA
// =========================

function loadTheme() {

  const savedTheme =
    localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
  } else {
    themeToggle.textContent = "🌙";
  }
}

// =========================
// PAGE LOAD HONE PAR
// =========================

// Theme load karo
loadTheme();

// Tasks render karo
renderTasks();