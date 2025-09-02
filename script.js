const inputBox =  document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const checked = document.querySelector("checked");
const taskRow = document.querySelector("row"); 

function addTask(){
    if (inputBox.value === ""){
        alert("Tu devrais ajouter une tache!")
    } else {
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span)
    }
    inputBox.value = "";
    saveData();
};

listContainer.addEventListener("click", function(e){
    if (e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        saveData();
    }
    else if (e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData();
    }
}, false);

function saveData(){
    localStorage.setItem("data", listContainer.innerHTML);
};

function showData(){
    listContainer.innerHTML = localStorage.getItem("data")
};

showData();