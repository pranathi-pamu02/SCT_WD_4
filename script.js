const taskInput = document.getElementById('taskInput');
const dateInput = document.getElementById('dateInput');
const timeInput = document.getElementById('timeInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// Set current date in header
document.getElementById('current-date').innerText = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

addBtn.addEventListener('click', () => {
    const taskText = taskInput.value;
    const dateText = dateInput.value;
    const timeText = timeInput.value;

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    createTaskElement(taskText, dateText, timeText);
    
    // Clear inputs
    taskInput.value = "";
    dateInput.value = "";
    timeInput.value = "";
});

function createTaskElement(text, date, time) {
    const li = document.createElement('li');
    li.className = 'task-item';

    li.innerHTML = `
        <div class="task-info">
            <strong>${text}</strong>
            <span>${date} ${time ? 'at ' + time : ''}</span>
        </div>
        <div class="actions">
            <button class="done-btn">✅</button>
            <button class="edit-btn">✏️</button>
            <button class="delete-btn">❌</button>
        </div>
    `;

    // Complete Action
    li.querySelector('.done-btn').addEventListener('click', () => {
        li.classList.toggle('completed');
    });

    // Delete Action
    li.querySelector('.delete-btn').addEventListener('click', () => {
        li.remove();
    });

    // Edit Action
    li.querySelector('.edit-btn').addEventListener('click', () => {
        const newText = prompt("Edit your task:", text);
        if (newText) {
            li.querySelector('strong').innerText = newText;
        }
    });

    taskList.appendChild(li);
}