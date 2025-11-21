// ========================================
// GLOBAL VARIABLES
// ========================================
let tasks = [];
let taskIdCounter = 1;

// ========================================
// DOM ELEMENTS
// ========================================
const taskTitleInput = document.getElementById('task-title');
const taskDescriptionInput = document.getElementById('task-description');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');
const emptyState = document.getElementById('empty-state');

// ========================================
// ADD TASK FUNCTION
// ========================================
function addTask() {
    const title = taskTitleInput.value.trim();
    const description = taskDescriptionInput.value.trim();

    // Validate inputs
    if (!title) {
        alert('Please enter a task title!');
        taskTitleInput.focus();
        return;
    }

    if (!description) {
        alert('Please enter a task description!');
        taskDescriptionInput.focus();
        return;
    }

    // Create new task object
    const task = {
        id: taskIdCounter++,
        title: title,
        description: description,
        completed: false
    };

    // Add to tasks array
    tasks.push(task);

    // Clear inputs
    taskTitleInput.value = '';
    taskDescriptionInput.value = '';
    taskTitleInput.focus();

    // Render tasks
    renderTasks();
}

// ========================================
// RENDER TASKS FUNCTION
// ========================================
function renderTasks() {
    // Clear task list
    taskList.innerHTML = '';

    // Show/hide empty state
    if (tasks.length === 0) {
        emptyState.classList.add('show');
        return;
    } else {
        emptyState.classList.remove('show');
    }

    // Render each task
    tasks.forEach(task => {
        const taskDiv = createTaskElement(task);
        taskList.appendChild(taskDiv);
    });

    // Update counter
    updateTaskCounter();
}

// ========================================
// CREATE TASK ELEMENT
// ========================================
function createTaskElement(task) {
    const taskDiv = document.createElement('div');
    taskDiv.className = `task-item ${task.completed ? 'completed' : ''}`;
    taskDiv.setAttribute('data-task-id', task.id);

    taskDiv.innerHTML = `
        <div class="task-header">
            <h3 class="task-title">${task.title}</h3>
        </div>
        <p class="task-description">${task.description}</p>
        <div class="task-actions">
            <button class="btn btn-success btn-sm" onclick="toggleComplete(${task.id})">
                ${task.completed ? 'Mark as Incomplete' : 'Mark as Completed'}
            </button>
            <button class="btn btn-warning btn-sm" onclick="editTask(${task.id})">Edit</button>
            <button class="btn btn-danger btn-sm" onclick="deleteTask(${task.id})">Delete</button>
        </div>
    `;

    return taskDiv;
}

// ========================================
// TOGGLE COMPLETE FUNCTION
// ========================================
function toggleComplete(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        task.completed = !task.completed;
        renderTasks();
    }
}

// ========================================
// DELETE TASK FUNCTION
// ========================================
function deleteTask(taskId) {
    if (confirm('Are you sure you want to delete this task?')) {
        tasks = tasks.filter(t => t.id !== taskId);
        renderTasks();
    }
}

// ========================================
// EDIT TASK FUNCTION
// ========================================
function editTask(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    const taskDiv = document.querySelector(`[data-task-id="${taskId}"]`);
    taskDiv.classList.add('edit-mode');

    taskDiv.innerHTML = `
        <div class="form-group">
            <input type="text" id="edit-title-${taskId}" class="edit-input" value="${task.title}">
        </div>
        <div class="form-group">
            <textarea id="edit-description-${taskId}" class="edit-input" rows="3">${task.description}</textarea>
        </div>
        <div class="task-actions">
            <button class="btn btn-success btn-sm" onclick="saveTask(${taskId})">Save</button>
            <button class="btn btn-danger btn-sm" onclick="cancelEdit(${taskId})">Cancel</button>
        </div>
    `;

    // Focus on title input
    document.getElementById(`edit-title-${taskId}`).focus();
}

// ========================================
// SAVE TASK FUNCTION
// ========================================
function saveTask(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    const newTitle = document.getElementById(`edit-title-${taskId}`).value.trim();
    const newDescription = document.getElementById(`edit-description-${taskId}`).value.trim();

    // Validate inputs
    if (!newTitle) {
        alert('Task title cannot be empty!');
        return;
    }

    if (!newDescription) {
        alert('Task description cannot be empty!');
        return;
    }

    // Update task
    task.title = newTitle;
    task.description = newDescription;

    // Re-render tasks
    renderTasks();
}

// ========================================
// CANCEL EDIT FUNCTION
// ========================================
function cancelEdit(taskId) {
    renderTasks();
}

// ========================================
// UPDATE TASK COUNTER
// ========================================
function updateTaskCounter() {
    let counterDiv = document.querySelector('.task-counter');

    // Create counter if it doesn't exist
    if (!counterDiv) {
        counterDiv = document.createElement('div');
        counterDiv.className = 'task-counter';
        taskList.parentElement.insertBefore(counterDiv, taskList);
    }

    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.completed).length;
    const pendingTasks = totalTasks - completedTasks;

    counterDiv.innerHTML = `
        Total Tasks: <span>${totalTasks}</span> |
        Completed: <span>${completedTasks}</span> |
        Pending: <span>${pendingTasks}</span>
    `;
}

// ========================================
// EVENT LISTENERS
// ========================================
addTaskBtn.addEventListener('click', addTask);

// Allow Enter key to add task from title input
taskTitleInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Allow Ctrl+Enter to add task from description input
taskDescriptionInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && e.ctrlKey) {
        addTask();
    }
});

// ========================================
// INITIALIZE APP
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('To-Do List App Loaded!');

    // Show empty state initially
    emptyState.classList.add('show');

    // Add some sample tasks for demonstration (optional)
    // Uncomment the following lines to start with sample tasks
    /*
    tasks = [
        {
            id: taskIdCounter++,
            title: 'Complete Assignment 7',
            description: 'Build a fully functional to-do list application with add, edit, delete, and complete features.',
            completed: false
        },
        {
            id: taskIdCounter++,
            title: 'Learn JavaScript',
            description: 'Study JavaScript concepts including DOM manipulation, events, and array methods.',
            completed: true
        },
        {
            id: taskIdCounter++,
            title: 'Practice CSS',
            description: 'Master CSS layouts, flexbox, grid, and responsive design techniques.',
            completed: false
        }
    ];
    renderTasks();
    */

    // Focus on title input
    taskTitleInput.focus();
});

// ========================================
// LOCAL STORAGE (OPTIONAL ENHANCEMENT)
// ========================================

// Save tasks to local storage
function saveTasks() {
    localStorage.setItem('todoTasks', JSON.stringify(tasks));
}

// Load tasks from local storage
function loadTasks() {
    const savedTasks = localStorage.getItem('todoTasks');
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
        if (tasks.length > 0) {
            taskIdCounter = Math.max(...tasks.map(t => t.id)) + 1;
        }
        renderTasks();
    }
}

// Uncomment to enable local storage
// loadTasks();

// Update the addTask, deleteTask, toggleComplete, and saveTask functions
// to call saveTasks() after each operation

// ========================================
// UTILITY FUNCTIONS
// ========================================

// Clear all tasks
function clearAllTasks() {
    if (confirm('Are you sure you want to delete all tasks?')) {
        tasks = [];
        renderTasks();
    }
}

// Clear completed tasks
function clearCompletedTasks() {
    if (confirm('Are you sure you want to delete all completed tasks?')) {
        tasks = tasks.filter(t => !t.completed);
        renderTasks();
    }
}

// Export tasks as JSON
function exportTasks() {
    const dataStr = JSON.stringify(tasks, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    const exportFileName = 'todo-tasks.json';

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileName);
    linkElement.click();
}
