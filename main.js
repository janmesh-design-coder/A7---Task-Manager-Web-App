// ======================= Side bar animation =================================
let editTaskIndex = null;


const menuBtn = document.querySelector("#menuBtn");
const sidebar = document.querySelector("#sidebar");
const modalTitle = document.querySelector("#modalTitle");

menuBtn.addEventListener("click", () => {
  sidebar.classList.toggle("hidden");
});

// ======================= theme switch=================================

const themeToggle = document.querySelector("#themeToggle");
const themeIcon = document.querySelector("#themeIcon");

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
  document.documentElement.classList.add("dark");
  themeIcon.classList.replace("ri-moon-line", "ri-sun-line");
}

themeToggle.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");

  const isDark = document.documentElement.classList.contains("dark");

  if (isDark) {
    themeIcon.classList.replace("ri-moon-line", "ri-sun-line");
    localStorage.setItem("theme", "dark");
  } else {
    themeIcon.classList.replace("ri-sun-line", "ri-moon-line");
    localStorage.setItem("theme", "light");
  }
});

// ======================= data table =================================

const tasks = [
  {
    title: "Design Landing Page",
    project: "Website Redesign",
    priority: "High",
    assignee: "John Doe",
    dueDate: "20 Jun 2026",
    status: "In Progress",
  },
  {
    title: "Create Mobile Wireframes",
    project: "Mobile App",
    priority: "Medium",
    assignee: "Sarah",
    dueDate: "22 Jun 2026",
    status: "Review",
  },
  {
    title: "Marketing Banner Design",
    project: "Marketing Campaign",
    priority: "Low",
    assignee: "David",
    dueDate: "25 Jun 2026",
    status: "Done",
  },
  {
    title: "Dashboard UI",
    project: "Product Launch",
    priority: "High",
    assignee: "Alex",
    dueDate: "18 Jun 2026",
    status: "To Do",
  },
  {
    title: "User Research",
    project: "Website Redesign",
    priority: "Medium",
    assignee: "Emma",
    dueDate: "28 Jun 2026",
    status: "In Progress",
  },

  {
    title: "User Flow",
    project: "Mobile App",
    priority: "High",
    assignee: "Steavn",
    dueDate: "21 Jun 2026",
    status: "In Progress",
  },
];

const taskTableBody = document.querySelector("#taskTableBody");

function renderTasks() {
  taskTableBody.innerHTML = tasks.map(
    (task, index) =>
      `<tr class="border-b border-slate-200 dark:border-zinc-800">

        <td class="px-6 py-4 font-medium">
          ${task.title}
        </td>

        <td class="px-6 py-4">
          ${task.project}
        </td>

        <td class="px-6 py-4">
          <span class="
            px-3 py-1 rounded-full text-xs font-medium
            ${task.priority === "High"
        ? "bg-red-100 text-red-600 dark:bg-red-500/10 dark:text-red-400"
        : task.priority === "Medium"
          ? "bg-amber-100 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400"
          : "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400"
      }
          ">
            ${task.priority}
          </span>
        </td>

        <td class="px-6 py-4">
          ${task.assignee}
        </td>

        <td class="px-6 py-4">
          ${task.dueDate}
        </td>

        <td class="px-6 py-4">
          <span class="
            px-3 py-1 rounded-full text-xs font-medium
            ${task.status === "Done"
        ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400"
        : task.status === "In Progress"
          ? "bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400"
          : task.status === "Review"
            ? "bg-amber-100 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400"
            : "bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-zinc-300"
      }
          ">
            ${task.status}
          </span>
        </td>

        <td class="px-6 py-4 text-right">

          <div class="relative inline-block">

            <button class="actionBtn text-indigo-600 dark:text-indigo-400">
              <i class="ri-more-2-fill"></i>
            </button>

            <div class="actionMenu hidden absolute right-0 top-8 w-40 rounded-xl border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 shadow-lg overflow-hidden z-10">

              <button class="viewTaskBtn w-full px-4 py-3 text-left hover:bg-slate-50 dark:hover:bg-zinc-800">
                <i class="ri-eye-line mr-2"></i> View Task
              </button>

              <button class="editTaskBtn w-full px-4 py-3 text-left hover:bg-slate-50 dark:hover:bg-zinc-800" data-index="${index}">
                 <i class="ri-pencil-line mr-2"></i> Edit Task
              </button>

              <button class="deleteTaskBtn w-full px-4 py-3 text-left text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
                  data-index="${index}">
                  
                  <i class="ri-delete-bin-line mr-2"></i>
                  Delete Task

                </button>

            </div>

          </div>

        </td>
      </tr>`,
  )
    .join("");
}

renderTasks();

document.addEventListener("click", (e) => {
  const actionBtn = e.target.closest(".actionBtn");

  document.querySelectorAll(".actionMenu").forEach((menu) => {
    menu.classList.add("hidden");
  });

  if (actionBtn) {
    const menu =
      actionBtn.parentElement.querySelector(".actionMenu");

    menu.classList.remove("hidden");

    e.stopPropagation();
  }
});

document.addEventListener("click", (e) => {
  const editBtn = e.target.closest(".editTaskBtn");

  if (!editBtn) return;

  console.log("Edit Clicked");

  const index = editBtn.dataset.index;
  const task = tasks[index];

  editTaskIndex = index;

  document.querySelector("#taskTitle").value = task.title;
  document.querySelector("#taskProject").value = task.project;
  document.querySelector("#taskPriority").value = task.priority;
  document.querySelector("#taskStatus").value = task.status;
  document.querySelector("#taskAssignee").value =
    task.assignee === "-" ? "" : task.assignee;

  modalTitle.textContent = "Edit Task";
  createTaskBtn.textContent = "Save";

  taskpopupModal.classList.remove("hidden");
});

// ======================= Popup Model =================================

const openModalBtn = document.querySelector("#openModalBtn");
const closeModalBtn = document.querySelector("#closeModalBtn");
const cancelModalBtn = document.querySelector("#cancelModalBtn");
const taskpopupModal = document.querySelector("#taskpopupModal");

openModalBtn.addEventListener("click", () => {
  taskpopupModal.classList.remove("hidden");
});

closeModalBtn.addEventListener("click", () => {
  taskpopupModal.classList.add("hidden");
});

cancelModalBtn.addEventListener("click", () => {
  taskpopupModal.classList.add("hidden");
});

// ======================= Create task =================================

const createTaskBtn = document.querySelector("#createTaskBtn");

createTaskBtn.addEventListener("click", () => {
  const title = document.querySelector("#taskTitle").value;
  const project = document.querySelector("#taskProject").value;
  const priority = document.querySelector("#taskPriority").value;
  const status = document.querySelector("#taskStatus").value;
  const assignee = document.querySelector("#taskAssignee").value;
  const dueDate = document.querySelector("#taskDueDate").value;

  let isValid = true;

  document.querySelector("#taskTitleError").classList.add("hidden");
  document.querySelector("#taskProjectError").classList.add("hidden");
  document.querySelector("#taskPriorityError").classList.add("hidden");
  document.querySelector("#taskStatusError").classList.add("hidden");

  if (!title.trim()) {
    document.querySelector("#taskTitleError").classList.remove("hidden");
    isValid = false;
  }

  if (!project) {
    document.querySelector("#taskProjectError").classList.remove("hidden");
    isValid = false;
  }

  if (!priority) {
    document.querySelector("#taskPriorityError").classList.remove("hidden");
    isValid = false;
  }

  if (!status) {
    document.querySelector("#taskStatusError").classList.remove("hidden");
    isValid = false;
  }

  if (!isValid) return;

  const newTask = {
    title,
    project,
    priority,
    status,
    assignee: assignee || "-",
    dueDate: dueDate || "-",
  };

  if (editTaskIndex !== null) {
    tasks[editTaskIndex] = newTask;
  } else {
    tasks.unshift(newTask);
  }

  renderTasks();

  taskpopupModal.classList.add("hidden");

  editTaskIndex = null;

  modalTitle.textContent = "Create New Task";
  createTaskBtn.textContent = "Create Task";

  document.querySelector("#taskTitle").value = "";
  document.querySelector("#taskDescription").value = "";
  document.querySelector("#taskProject").value = "";
  document.querySelector("#taskPriority").value = "";
  document.querySelector("#taskStatus").value = "";
  document.querySelector("#taskAssignee").value = "";
  document.querySelector("#taskDueDate").value = "";
});

// ======================= delete vtask =================================


let deleteTaskIndex = null;

const deleteModal = document.querySelector("#deleteModal");
const cancelDeleteBtn = document.querySelector("#cancelDeleteBtn");
const confirmDeleteBtn = document.querySelector("#confirmDeleteBtn");

document.addEventListener("click", (e) => {
  const deleteBtn = e.target.closest(".deleteTaskBtn");

  if (!deleteBtn) return;

  deleteTaskIndex = deleteBtn.dataset.index;

  deleteModal.classList.remove("hidden");
});

cancelDeleteBtn.addEventListener("click", () => {
  deleteModal.classList.add("hidden");
});

confirmDeleteBtn.addEventListener("click", () => {
  tasks.splice(deleteTaskIndex, 1);

  renderTasks();

  deleteModal.classList.add("hidden");

  deleteTaskIndex = null;
});