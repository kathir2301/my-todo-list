const input = document.querySelector(".input-box");
const button = document.querySelector(".add-button");
const todolist = document.querySelector(".todo-list");

button.addEventListener("click",addtodo);
todolist.addEventListener("click",deletetodo);
todolist.addEventListener("click",checktodo);

function addtodo(event){
    event.preventDefault();

    const todoDiv = document.createElement("div")
    todoDiv.classList.add("todo-container")

    const todoitem = document.createElement("li")
    todoitem.classList.add("todo-item")
    todoitem.innerText = input.value;
    todoDiv.appendChild(todoitem);

    const deletebutton = document.createElement("button")
    deletebutton.classList.add("deletebtn")
    deletebutton.innerHTML='<i class="fa-solid fa-trash-can"></i>'
    todoDiv.appendChild(deletebutton);

    const completebutton = document.createElement("button")
    completebutton.classList.add("completebtn")
    completebutton.innerHTML='<i class="fa-solid fa-check"></i>'
    todoDiv.appendChild(completebutton);

    todolist.appendChild(todoDiv);
    input.value=""; 

}

function deletetodo(event){
    const item = event.target;
    if(item.classList[0]==="deletebtn"){
        const delitem = item.parentElement;
        delitem.remove();
    }
    if(item.classList[0]==="completebtn"){
        const delitem = item.parentElement;
        delitem.classList.toggle("completed");   //toggle-like on off 
    }
}


