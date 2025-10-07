// Todo App - Pure JavaScript Implementation

// State
let todos = [];
let currentFilter = 'all';

// DOM Elements
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const emptyState = document.getElementById('empty-state');
const emptyMessage = document.getElementById('empty-message');
const statsFooter = document.getElementById('stats-footer');
const statsText = document.getElementById('stats-text');
const filterButtons = document.querySelectorAll('.filter-btn');
const countAll = document.getElementById('count-all');
const countActive = document.getElementById('count-active');
const countCompleted = document.getElementById('count-completed');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toast-message');

// Initialize App
function init() {
    loadTodos();
    renderTodos();
    updateCounts();
    attachEventListeners();
}

// Load todos from localStorage
function loadTodos() {
    const saved = localStorage.getItem('todos');
    if (saved) {
        try {
            todos = JSON.parse(saved);
        } catch (e) {
            console.error('Error loading todos:', e);
            todos = [];
        }
    }
}

// Save todos to localStorage
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Event Listeners
function attachEventListeners() {
    // Form submission
    todoForm.addEventListener('submit', handleAddTodo);

    // Filter buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            setFilter(filter);
        });
    });
}

// Add Todo
function handleAddTodo(e) {
    e.preventDefault();
    
    const text = todoInput.value.trim();
    if (!text) return;

    const newTodo = {
        id: Date.now().toString(),
        text: text,
        completed: false
    };

    todos.unshift(newTodo);
    saveTodos();
    renderTodos();
    updateCounts();
    todoInput.value = '';
    
    showToast('Tâche ajoutée avec succès!');
}

// Toggle Todo
function toggleTodo(id) {
    todos = todos.map(todo => 
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    saveTodos();
    renderTodos();
    updateCounts();
}

// Delete Todo
function deleteTodo(id) {
    const todoElement = document.querySelector(`[data-id="${id}"]`);
    if (todoElement) {
        todoElement.classList.add('removing');
        setTimeout(() => {
            todos = todos.filter(todo => todo.id !== id);
            saveTodos();
            renderTodos();
            updateCounts();
            showToast('Tâche supprimée!');
        }, 300);
    }
}

// Set Filter
function setFilter(filter) {
    currentFilter = filter;
    
    // Update active button
    filterButtons.forEach(btn => {
        if (btn.dataset.filter === filter) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    renderTodos();
}

// Get Filtered Todos
function getFilteredTodos() {
    switch (currentFilter) {
        case 'active':
            return todos.filter(todo => !todo.completed);
        case 'completed':
            return todos.filter(todo => todo.completed);
        default:
            return todos;
    }
}

// Render Todos
function renderTodos() {
    const filteredTodos = getFilteredTodos();
    
    // Clear list
    todoList.innerHTML = '';
    
    // Show/hide empty state
    if (filteredTodos.length === 0) {
        emptyState.classList.add('visible');
        updateEmptyMessage();
    } else {
        emptyState.classList.remove('visible');
    }
    
    // Render each todo
    filteredTodos.forEach(todo => {
        const todoElement = createTodoElement(todo);
        todoList.appendChild(todoElement);
    });
    
    // Update stats
    updateStats();
}

// Create Todo Element
function createTodoElement(todo) {
    const div = document.createElement('div');
    div.className = 'todo-item';
    div.dataset.id = todo.id;
    
    // Checkbox
    const checkbox = document.createElement('div');
    checkbox.className = `todo-checkbox ${todo.completed ? 'completed' : ''}`;
    checkbox.innerHTML = '<i class="fa-solid fa-check"></i>';
    checkbox.addEventListener('click', () => toggleTodo(todo.id));
    
    // Text
    const text = document.createElement('span');
    text.className = `todo-text ${todo.completed ? 'completed' : ''}`;
    text.textContent = todo.text;
    
    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';
    deleteBtn.addEventListener('click', () => deleteTodo(todo.id));
    
    div.appendChild(checkbox);
    div.appendChild(text);
    div.appendChild(deleteBtn);
    
    return div;
}

// Update Counts
function updateCounts() {
    const total = todos.length;
    const active = todos.filter(todo => !todo.completed).length;
    const completed = todos.filter(todo => todo.completed).length;
    
    countAll.textContent = total;
    countActive.textContent = active;
    countCompleted.textContent = completed;
}

// Update Stats Footer
function updateStats() {
    const activeCount = todos.filter(todo => !todo.completed).length;
    
    if (todos.length > 0 && activeCount > 0) {
        statsFooter.classList.add('visible');
        statsText.textContent = `${activeCount} tâche${activeCount > 1 ? 's' : ''} restante${activeCount > 1 ? 's' : ''}`;
    } else {
        statsFooter.classList.remove('visible');
    }
}

// Update Empty Message
function updateEmptyMessage() {
    const emptyHint = emptyState.querySelector('.empty-hint');
    
    switch (currentFilter) {
        case 'active':
            emptyMessage.textContent = 'Aucune tâche en cours';
            emptyHint.style.display = 'none';
            break;
        case 'completed':
            emptyMessage.textContent = 'Aucune tâche terminée';
            emptyHint.style.display = 'none';
            break;
        default:
            emptyMessage.textContent = 'Aucune tâche pour le moment';
            emptyHint.style.display = 'block';
            break;
    }
}

// Show Toast Notification
function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
