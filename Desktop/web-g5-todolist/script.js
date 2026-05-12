const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const duedate = document.getElementById('due-date')

let todos = JSON.parse(localStorage.getItem("todos")) || [];

const saveToLocalStorage = () => {
    localStorage.setItem("todos", JSON.stringify(todos));
}

const renderTodos = () => {
    todoList.innerHTML = "";
    todos.forEach((todo) => {
        const li = document.createElement("li");
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <div class="todo-content">
                <span class="todo-text">${todo.text}</span>
                <span class="todo-date">${todo.dueDate || 'No date'}</span>
            </div>
            <div class="actions">
                <button class="btn-check" onclick="doneBtnClickHandler(${todo.id})">done</button>
                <button class="btn-delete" onclick="deleteBtnClickHandler(${todo.id})">remove</button>
            </div>
        `;
        
        todoList.appendChild(li);
    });
}

const deleteBtnClickHandler = (id) => {
    todos = todos.filter((todo) => todo.id !== id)
    saveToLocalStorage();
    renderTodos();
}

const doneBtnClickHandler = (id) => {
    todos = todos.map((todo)=>{
        if (todo.id === id){
            return{...todo,completed:!todo.completed};
        }
        return todo
    })

    saveToLocalStorage();
    renderTodos();
}


todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const newTodo = {
        id: Date.now(),
        text: todoInput.value,
        dueDate: duedate.value, 
        completed: false
    };
    todos.push(newTodo);
    saveToLocalStorage();
    todoForm.reset();
    renderTodos();
});

renderTodos();