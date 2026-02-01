const inputBox = document.getElementById("input-box");
const taskList = document.getElementById("task-list");

function addTask() {
    const task = inputBox.value.trim();
    if (task === "") {
        alert("Please enter a task.");
        return;
    }

    const listItem = document.createElement("li");
    listItem.innerHTML = task;
    taskList.appendChild(listItem);

    // add remove button
    const span = document.createElement("span");
    span.innerHTML = "\u00d7";
    listItem.appendChild(span);

    inputBox.value = "";
    saveData();
}


taskList.addEventListener("click", (e) => {
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        saveData();
    } 
    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData();
    }
})


function saveData(){
    localStorage.setItem("data", taskList.innerHTML);
}

function showTask(){
    taskList.innerHTML = localStorage.getItem("data");
}
showTask();

