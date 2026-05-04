let todoList = [
    { text: "Learn HTML", id: 1 },
    { text: "Learn CSS", id: 2 },
    { text: "Learn JavaScript", id: 3 }
];

let container = document.getElementById("todoItemsContainer");

function createTodo(todo) {
    let li = document.createElement("li");
    li.textContent = todo.text;
    container.appendChild(li);
}

for (let todo of todoList) {
    createTodo(todo);
}