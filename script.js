let taskValue = document.getElementById("task");

const mybutton = document.getElementById("mybutton");

const ul = document.getElementById("ulist");

//load tasks when page opens from local storage
window.onload=()=>{
    const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    storedTasks.forEach(task => {
        addTaskToDom(task);
    });
}
    
//add new task on button click
mybutton.addEventListener('click',function(event){
    event.preventDefault();
    
    if(taskValue.value.trim() !== ""){
        const task = taskValue.value.trim();
        
        addTaskToDom(task);

        //add to local storage
        const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
        storedTasks.push(task);
        localStorage.setItem("tasks", JSON.stringify(storedTasks));

        taskValue.value = "";
    }
});

//function to create list and delete button
function addTaskToDom(task) {
    let li = document.createElement("li");
    li.innerText = task;

    // actions container
    let actions = document.createElement("div");
    actions.classList.add("task-actions");

    let compButton = document.createElement("button");
    compButton.innerText = "✔";
    compButton.classList.add("task-btn", "complete-btn");

    compButton.addEventListener("click", function () {
        li.classList.toggle("completed"); // add/remove a class
        compButton.classList.toggle("active"); // affects ✔ button
    });

    let deleteButton = document.createElement("button");
    deleteButton.innerText = "X";
    deleteButton.classList.add("task-btn", "delete-btn");

    deleteButton.addEventListener("click", function () {
        ul.removeChild(li);
        let storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
        storedTasks = storedTasks.filter(t => t !== task);
        localStorage.setItem("tasks", JSON.stringify(storedTasks));
    });

    // append buttons inside actions container
    actions.appendChild(compButton);
    actions.appendChild(deleteButton);

    // append actions container inside li
    li.appendChild(actions);
    ul.appendChild(li);
}




















// mybutton.addEventListener('click', function(event){

    

//     event.preventDefault();

//     const ul = document.querySelector("ul");

//     let li = document.createElement("li");
//     li.innerText = taskValue.value; 



//     taskValue.value = " "; 



//     let deleteButton = document.createElement("button");

//     deleteButton.innerText = "X";

//     deleteButton.style.marginLeft = "10px"
//     deleteButton.addEventListener('click', function(){
//         ul.removeChild(li);
//     })

//     li.appendChild(deleteButton);

//     ul.appendChild(li);
    
//     let myTasks = [];

//     myTasks.push(li);


//     const taskList = JSON.stringify(myTasks);

//     localStorage.setItem("array", taskList);

//     window.onload = ()=>{
//         const task = localStorage.getItem("array")
//     }

    //inner text is used when particular element is holding that data like in headers
    //but value is used when we want to simultaneously control inputs like in forms

    
// })