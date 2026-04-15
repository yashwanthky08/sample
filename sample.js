// Simple To-Do List App

let todos = [];

// Add a task
function addTask(task) {
    todos.push(task);
    console.log(`Added: "${task}"`);
}

// Remove a task
function removeTask(index) {
    if (index >= 0 && index < todos.length) {
        console.log(`Removed: "${todos[index]}"`);
        todos.splice(index, 1);
    } else {
        console.log("Invalid index");
    }
}

// Show all tasks
function showTasks() {
    console.log("\nYour To-Do List:");
    todos.forEach((task, index) => {
        console.log(`${index}: ${task}`);
    });
}

// Example usage
addTask("Learn JavaScript");
addTask("Build a project");
showTasks();

removeTask(0);
showTasks();