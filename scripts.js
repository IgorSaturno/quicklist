// Array para armazenar as tasks
let tasks = [];

// Elementos do DOM
const form = document.getElementById("add-item-form");
const input = document.getElementById("item-input");
const itemsList = document.getElementById("items-list");
const toastAlert = document.getElementById("toast-alert");
const toastClose = toastAlert.querySelector(".toast-close");

// Função para renderizar todas as tasks
function renderTasks() {
  itemsList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "item-card";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "item-checkbox";
    checkbox.id = `item-${index}`;
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => {
      toggleTask(index);
    });

    const label = document.createElement("label");
    label.htmlFor = `item-${index}`;
    label.className = "item-name";
    label.textContent = task.name;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "item-delete";
    deleteButton.setAttribute("aria-label", "Remover item");
    deleteButton.addEventListener("click", () => {
      deleteTask(index);
    });

    const deleteIcon = document.createElement("img");
    deleteIcon.src = "./assets/icons/delete.svg";
    deleteIcon.alt = "Remover";

    deleteButton.appendChild(deleteIcon);
    li.appendChild(checkbox);
    li.appendChild(label);
    li.appendChild(deleteButton);
    itemsList.appendChild(li);
  });
}

// Função para adicionar uma nova task
function addTask(taskName) {
  if (taskName.trim() === "") {
    return;
  }

  const newTask = {
    id: Date.now(),
    name: taskName.trim(),
    completed: false,
  };

  tasks.push(newTask);
  renderTasks();
  input.value = "";
}

// Função para alternar o status de conclusão da task
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

// Função para mostrar o toast de notificação
function showToast() {
  toastAlert.classList.add("show");

  // Fecha automaticamente após 3 segundos
  setTimeout(() => {
    hideToast();
  }, 3000);
}

// Função para esconder o toast
function hideToast() {
  toastAlert.classList.remove("show");
}

// Função para deletar uma task
function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
  showToast();
}

// Event listeners
form.addEventListener("submit", (e) => {
  e.preventDefault();
  addTask(input.value);
});

// Event listener para fechar o toast
if (toastClose) {
  toastClose.addEventListener("click", () => {
    hideToast();
  });
}

// Renderizar tasks iniciais (caso já existam no localStorage ou array)
renderTasks();
