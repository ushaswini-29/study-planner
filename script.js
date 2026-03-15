let tasks = JSON.parse(localStorage.getItem("tasks")) || []

displayTasks()

function addTask(){

    let input = document.getElementById("taskInput")
    let text = input.value.trim()

    if(text === ""){
        alert("Enter a task")
        return
    }

    tasks.push({
        text:text,
        completed:false
    })

    input.value=""

    saveTasks()
    displayTasks()
}

function displayTasks(){

    let list = document.getElementById("taskList")
    list.innerHTML=""

    for(let i=0;i<tasks.length;i++){

        let li = document.createElement("li")

        if(tasks[i].completed){
            li.classList.add("completed")
        }

        li.innerHTML = `
        ${tasks[i].text}
        <div class="task-buttons">
        <button class="done-btn" onclick="toggleTask(${i})">Done</button>
        <button class="delete-btn" onclick="deleteTask(${i})">Delete</button>
        </div>
        `

        list.appendChild(li)
    }

    updateProgress()
}

function toggleTask(index){

    tasks[index].completed = !tasks[index].completed

    saveTasks()
    displayTasks()
}

function deleteTask(index){

    tasks.splice(index,1)

    saveTasks()
    displayTasks()
}

function saveTasks(){
    localStorage.setItem("tasks",JSON.stringify(tasks))
}

function updateProgress(){

    let completed = 0

    for(let i=0;i<tasks.length;i++){
        if(tasks[i].completed){
            completed++
        }
    }

    let percent = 0

    if(tasks.length > 0){
        percent = Math.round((completed/tasks.length)*100)
    }

    document.getElementById("progressText").innerText = percent + "% Completed"

    document.getElementById("progressFill").style.width = percent + "%"
}