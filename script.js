const titleInput = document.getElementById('title');
const descInput = document.getElementById('description');
const saveBtn = document.getElementById('saveBtn');
const taskList = document.getElementById('taskList');

// Load from localStorage
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${task.title}</td>
      <td>${task.description}</td>
      <td><button class="delete-btn" onclick="deleteTask(${index})">X</button></td>
    `;
    taskList.appendChild(row);
  });
}

function deleteTask(index) {
  tasks.splice(index, 1);
  localStorage.setItem('tasks', JSON.stringify(tasks));
  renderTasks();
}

saveBtn.addEventListener('click', () => {
  const title = titleInput.value.trim();
  const description = descInput.value.trim();

  if (title === '' || description === '') {
    alert('Please fill out both fields!');
    return;
  }

  const task = { title, description };
  tasks.push(task);
  localStorage.setItem('tasks', JSON.stringify(tasks));

  titleInput.value = '';
  descInput.value = '';
  renderTasks();
});

renderTasks();
