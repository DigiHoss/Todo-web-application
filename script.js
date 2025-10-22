
// declaration of consts
const todolist = document.getElementById("todo-list");
const addButton = document.getElementById("add-button");
const newTodoInput = document.getElementById("new-todo");


function addTodo(text, completed = false) {
    const li = document.createElement("li");
    li.className = "todo-item";

    if (completed) {
        li.classList.add("todo-item-completed");
    };



    li.innerHTML = `<input type="checkbox" ${completed ? "checked" : ""} />
            <label>${text}</label>
            <div class="todo-actions">
              <div class="icon edit-icon">
                <i class="fa-solid fa-pencil"></i>
              </div>
              <div class="icon delete-icon">
                <i class="fa-solid fa-trash"></i>
              </div>
            </div>`;


    todolist.appendChild(li);
}

function handleAddButtonClick() {
    const text = newTodoInput.value.trim();


    if (text !== "") {
        addTodo(text);
        newTodoInput.value = "";
    }
}

function toggleTodoCompleted(element) {
    if (!element) return;
    const item = element.closest(".todo-item");
    if (!item) return;
    item.classList.toggle("todo-item-completed");

}

function deleteTodoItem(target){
    const item = target.closest(".todo-item");
    if (!item) return;
    item.remove();
}

function handleTodoListClick(e) {
    const target = e.target;

    // Delete button (or any element inside .delete-icon)
    if (target.closest('.delete-icon')) {
        deleteTodoItem(target);
        return;
    }

    // Checkbox toggle
    if (target.matches('input[type="checkbox"]') || target.type === 'checkbox') {
        toggleTodoCompleted(target);
        return;
    }

    // Clicking the label should toggle the checkbox if present
    if (target.tagName === 'LABEL') {
        const checkbox = target.previousElementSibling;
        if (checkbox && checkbox.type === 'checkbox') {
            toggleTodoCompleted(checkbox);
        }
    }

}

if (addButton) addButton.addEventListener('click', handleAddButtonClick);
if (newTodoInput) {
    // allow Enter to add
    newTodoInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') handleAddButtonClick();
    });
}
if (todolist) todolist.addEventListener('click', handleTodoListClick);
