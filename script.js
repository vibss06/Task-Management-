const taskName = document.querySelector("#taskName");
const category = document.querySelector("#category");
const addTask = document.querySelector("#addTask");
const tasksDiv = document.querySelector(".tasks");
const search = document.querySelector("#search");
const filter = document.querySelector("#filter");
const count = document.querySelector("#count");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function showTasks(arr = tasks){
    tasksDiv.innerHTML = "";
    let completedCount = 0;
    arr.forEach(function(task,index){
        if(task.completed){
            completedCount++;
        }
        tasksDiv.innerHTML += `
        <div class="task">
            <div class="left">
                <input
                type="checkbox"
                class="complete"
                data-index="${index}"
                ${task.completed ? "checked" : ""}>
                <div>

                    <h3 class="${task.completed ? "completed" : ""}">
                    ${task.name}
                    </h3>
                    <p>${task.category}</p>
                </div>
            </div>
            <button class="delete" data-index="${index}">
            Delete
            </button>
        </div>
        `;
    });
    count.innerText = completedCount;
}

showTasks();

addTask.addEventListener("click",function(){
    if(taskName.value.trim() === ""){
        alert("Enter Task");
        return;}
    let obj = {
        name:taskName.value,
        category:category.value,
        completed:false
    };
    tasks.push(obj);
    localStorage.setItem("tasks",JSON.stringify(tasks));
    showTasks();
    taskName.value = "";
});

tasksDiv.addEventListener("click",function(event){

    if(event.target.classList.contains("delete")){
        let index = event.target.dataset.index;
        tasks.splice(index,1);
        localStorage.setItem("tasks",JSON.stringify(tasks));
        showTasks();
    }

    if(event.target.classList.contains("complete")){
        let index = event.target.dataset.index;
        tasks[index].completed =
        !tasks[index].completed;
        localStorage.setItem("tasks",JSON.stringify(tasks));

        showTasks();
    }
});
search.addEventListener("input",function(){

    let value = search.value.toLowerCase();
    let filtered = tasks.filter(function(task){
        return task.name
        .toLowerCase()
        .includes(value);
    });
    showTasks(filtered);
});

filter.addEventListener("change",function(){

    let value = filter.value;
    if(value === "All"){
        showTasks(tasks);
        return;
    }
    let filtered = tasks.filter(function(task){
        return task.category === value;
    });
    showTasks(filtered);

});