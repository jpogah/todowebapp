

(function () {
  const STORAGE_KEY = 'todo-tasks';

  let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  let nextId = tasks.length ? Math.max(...tasks.map(t => t.id)) + 1 : 1;

  const taskInput = document.getElementById('task-input');
  const addBtn = document.getElementById('add-btn');
  const taskList = document.getElementById('task-list');
  const emptyState = document.getElementById('empty-state');
  const taskCount = document.getElementById('task-count');

  function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  function addTask(text) {
    text = text.trim();
    if (!text) return;
    tasks.push({ id: nextId++, text: text, completed: false });
    saveTasks();
    render();
  }

  function toggleComplete(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
      task.completed = !task.completed;
      saveTasks();
      render();
    }
  }

  function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    render();
  }

  function render() {
    taskList.innerHTML = '';

    tasks.forEach(function (task) {
      const li = document.createElement('li');
      if (task.completed) li.classList.add('completed');

      const span = document.createElement('span');
      span.className = 'task-text';
      span.textContent = task.text;

      const completeBtn = document.createElement('button');
      completeBtn.className = 'complete-btn';
      completeBtn.textContent = task.completed ? '\u21A9' : '\u2713';
      completeBtn.dataset.id = task.id;

      const deleteBtn = document.createElement('button');
      deleteBtn.className = 'delete-btn';
      deleteBtn.textContent = '\u2715';
      deleteBtn.dataset.id = task.id;

      li.appendChild(span);
      li.appendChild(completeBtn);
      li.appendChild(deleteBtn);
      taskList.appendChild(li);
    });

    emptyState.style.display = tasks.length ? 'none' : '';
    taskCount.textContent = tasks.length;
  }

  addBtn.addEventListener('click', function () {
    addTask(taskInput.value);
    taskInput.value = '';
    taskInput.focus();
  });

  taskInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      addTask(taskInput.value);
      taskInput.value = '';
    }
  });

  taskList.addEventListener('click', function (e) {
    const btn = e.target.closest('button');
    if (!btn) return;
    const id = Number(btn.dataset.id);
    if (btn.classList.contains('complete-btn')) {
      toggleComplete(id);
    } else if (btn.classList.contains('delete-btn')) {
      deleteTask(id);
    }
  });

  render();
})();
