// JavaScript for Todo List App
document.addEventListener('DOMContentLoaded', function() {
    const titleInput = document.getElementById('todo-input');
    const descInput = document.getElementById('desc-input');
    const dateInput = document.getElementById('date-input');
    const alarmInput = document.getElementById('alarm-input');
    const priorityInput = document.getElementById('priority-input');
    const categoryInput = document.getElementById('category-input');
    const addBtn = document.getElementById('add-btn');
    const todoList = document.getElementById('todo-list');
    const todoForm = document.getElementById('todo-form');
    const filterStatus = document.getElementById('filter-status');
    const filterCategory = document.getElementById('filter-category');
    const filterPriority = document.getElementById('filter-priority');

    let alarmTimeouts = [];
    let todos = [];
    let editIndex = null;

    function renderTodos() {
        todoList.innerHTML = '';
        let filtered = todos.filter(function(todo, idx) {
            // Status
            if (filterStatus.value === 'completed' && !todo.completed) return false;
            if (filterStatus.value === 'pending' && todo.completed) return false;
            // Category
            if (filterCategory.value !== 'all' && todo.category !== filterCategory.value) return false;
            // Priority
            if (filterPriority.value !== 'all' && todo.priority !== filterPriority.value) return false;
            return true;
        });
        filtered.forEach(function(todo, idx) {
            const li = createTodoItem(todo, idx);
            todoList.appendChild(li);
        });
    }

    function createTodoItem(todo, idx) {
        const li = document.createElement('li');
        li.className = 'todo-item';
        if (todo.completed) li.classList.add('completed');

        // Main row: title and actions
        const mainDiv = document.createElement('div');
        mainDiv.className = 'todo-main';

        // Check mark
        const check = document.createElement('input');
        check.type = 'checkbox';
        check.checked = todo.completed;
        check.addEventListener('change', function() {
            todo.completed = check.checked;
            renderTodos();
        });
        mainDiv.appendChild(check);

        const span = document.createElement('span');
        span.className = 'todo-text';
        span.textContent = todo.title;
        mainDiv.appendChild(span);

        // Status
        const status = document.createElement('span');
        status.className = 'todo-status';
        status.textContent = todo.completed ? 'Completed' : 'In Progress';
        mainDiv.appendChild(status);

        // Priority
        const priority = document.createElement('span');
        priority.className = 'todo-priority priority-' + todo.priority;
        priority.textContent = todo.priority;
        mainDiv.appendChild(priority);

        // Category
        const category = document.createElement('span');
        category.className = 'todo-category';
        category.textContent = todo.category;
        mainDiv.appendChild(category);

        // Edit button
        const editBtn = document.createElement('button');
        editBtn.className = 'edit-btn';
        editBtn.textContent = 'Edit';
        editBtn.addEventListener('click', function() {
            titleInput.value = todo.title;
            descInput.value = todo.desc;
            dateInput.value = todo.date;
            alarmInput.value = todo.alarm;
            priorityInput.value = todo.priority;
            categoryInput.value = todo.category;
            editIndex = idx;
        });
        mainDiv.appendChild(editBtn);

        // Delete button
        const delBtn = document.createElement('button');
        delBtn.className = 'delete-btn';
        delBtn.textContent = 'Delete';
        delBtn.addEventListener('click', function() {
            todos.splice(idx, 1);
            renderTodos();
        });
        mainDiv.appendChild(delBtn);

        // Details row: description, date, alarm
        const detailsDiv = document.createElement('div');
        detailsDiv.className = 'todo-details';

        const descSpan = document.createElement('span');
        descSpan.className = 'todo-desc';
        descSpan.textContent = todo.desc;
        detailsDiv.appendChild(descSpan);

        const dateSpan = document.createElement('span');
        dateSpan.className = 'todo-time';
        dateSpan.textContent = 'Date: ' + todo.date;
        detailsDiv.appendChild(dateSpan);

        const alarmSpan = document.createElement('span');
        alarmSpan.className = 'todo-time';
        alarmSpan.textContent = 'Alarm: ' + todo.alarm;
        detailsDiv.appendChild(alarmSpan);

        li.appendChild(mainDiv);
        li.appendChild(detailsDiv);

        // Set alarm
        if (!todo.alarmSet) {
            setAlarm(li, todo.title, todo.date, todo.alarm);
            todo.alarmSet = true;
        }

        return li;
    }

    function setAlarm(li, title, date, alarm) {
        const alarmDateTime = new Date(date + 'T' + alarm);
        const now = new Date();
        const ms = alarmDateTime - now;
        if (ms > 0) {
            const timeout = setTimeout(function() {
                alert('Alarm for: ' + title);
                li.style.background = '#fffbe6';
            }, ms);
            alarmTimeouts.push(timeout);
        }
    }

    todoForm.onsubmit = function(e) {
        e.preventDefault();
        const title = titleInput.value.trim();
        const desc = descInput.value.trim();
        const date = dateInput.value;
        const alarm = alarmInput.value;
        const priority = priorityInput.value;
        const category = categoryInput.value;
        if (title && desc && date && alarm && priority && category) {
            const todoObj = {
                title, desc, date, alarm, priority, category, completed: false, alarmSet: false
            };
            if (editIndex !== null) {
                todos[editIndex] = todoObj;
                editIndex = null;
            } else {
                todos.push(todoObj);
            }
            titleInput.value = '';
            descInput.value = '';
            dateInput.value = '';
            alarmInput.value = '';
            priorityInput.value = '';
            categoryInput.value = '';
            titleInput.focus();
            renderTodos();
        }
    };

    [filterStatus, filterCategory, filterPriority].forEach(function(el) {
        el.addEventListener('input', renderTodos);
        el.addEventListener('change', renderTodos);
    });

    renderTodos();
});
