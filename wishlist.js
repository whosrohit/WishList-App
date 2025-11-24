let todoInput = document.querySelector(".input");
let addButton = document.querySelector(".button");
let showList = document.querySelector(".todos-container");
let todo;
let localItem = JSON.parse(localStorage.getItem("todo")); //parsing the string back to the array
let todoList = localItem || [];

addButton.addEventListener("click", (e) => {
    e.preventDefault();
    todo = todoInput.value;

    if (todo.length > 0) {
        todoList.push({ id: uuid(), todo, isCompleted: false });
    }
    localStorage.setItem("todo", JSON.stringify(todoList)); //storing the data in the local storage and stringfy the object
    showTodos(todoList);
    todoInput.value = "";
});

/*isCompleting: checking or unchecking the todo items */
showList.addEventListener("click", (e) => {
    let key = e.target.dataset.key;
    let delTodoKey = e.target.dataset.todokey;

    todoList = todoList.map(todo =>
        todo.id === key ? { ...todo, isCompleted: !todo.isCompleted } : todo);

    // Use filter to delete the item only if it's completed
    if (e.target.classList.contains('del-btn')) {
        todoList = todoList.filter(todo => !(todo.id === delTodoKey && todo.isCompleted));
    }

    localStorage.setItem("todo", JSON.stringify(todoList));
    showTodos(todoList);
});

/*Creating function to generate unique id */
function uuid() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (param) {
        const number = Math.random() * 16 | 0;
        const randomNumber = (param === 'x' ? number : (number & 0x3 | 0x8));
        return randomNumber.toString(16);
    });
}

/*Displaying the todo list items */
function showTodos(todoList) {
    showList.innerHTML = todoList.map(({ id, todo, isCompleted }) => `<div class= "todo relative">
    <input class="t-checkbox t-pointer" id="item-${id}" type="checkbox" data-key=${id} ${isCompleted ? "checked" : ""}>
    <label for="item-${id}" class="todo todo-text t-pointer ${isCompleted ? "checked-todo" : ""}" data-key=${id}>${todo}</label>
    <button class= "absolute right-0 button cursor"><span class="del-btn material-icons-outlined" data-todokey=${id}>delete</span></button>
    </div>`);
}

showTodos(todoList); //calling the todoList function