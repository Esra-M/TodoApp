window.onload = function() {
    loadTodos();
};

async function loadTodos() {
    const response = await fetch('/notes');
    const todos = await response.json();
    displayTodos(todos);
}

function displayTodos(todos) {
    const todoList = document.getElementById('todoList');
    todoList.innerHTML = '';

    if (todos.length === 0) {
        todoList.innerHTML = '<p class="empty">No tasks yet</p>';
        return;
    }

    todos.forEach(todo => {
        const todoItem = document.createElement('div');
        todoItem.className = `todo-item ${todo.done ? 'done' : ''}`;
        todoItem.innerHTML = `
            <input type="checkbox" ${todo.done ? 'checked' : ''} onchange="toggleTodo(${todo.id}, ${!todo.done})">
            <span class="todo-text" onclick="startEdit(${todo.id}, this)">${todo.text}</span>
            <input type="text" class="edit-input" style="display:none" onblur="saveEdit(${todo.id}, this, ${todo.done})">
            <button onclick="deleteTodo(${todo.id})">Delete</button>
        `;
        todoList.appendChild(todoItem);
            
    });
}

async function addTodo() {
    const note = document.getElementById('todoNote').value.trim();
    if (!note) return;

    const todo = {
        text: note,
        done: false
    };

    await fetch('/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(todo)
    });

    document.getElementById('todoNote').value = '';
    loadTodos();
}

async function toggleTodo(id, done) {
    const response = await fetch(`/notes/${id}`);
    const todo = await response.json();
    todo.done = done;

    await fetch('/notes', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(todo)
    });

    loadTodos();
}

function startEdit(id, span) {
    const input = span.nextElementSibling;
    input.value = span.textContent;
    span.style.display = 'none';
    input.style.display = 'inline';
    input.focus();
}

async function saveEdit(id, input, done) {
    const newNote = input.value.trim();
    if (!newNote) {
        loadTodos();
        return;
    }

    const todo = {
        id: id,
        text: newNote,
        done: done
    };

    await fetch('/notes', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(todo)
    });

    loadTodos();
}

async function deleteTodo(id) {
    await fetch(`/notes/${id}`, { method: 'DELETE' });
    loadTodos();
}
