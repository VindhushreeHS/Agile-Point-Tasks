const input = document.getElementById("input");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");
const dateInput = document.getElementById("dateInput");

let tasks = [];

function addTask(task){
    let value = input.value.trim();
    let dueDate = dateInput.value;

    if(!value)return;

    tasks.push({
        date: Date.now(),
        task: value,
        isEditing: false,
        dueDate: dueDate || null
    });

    input.value = "";
    dateInput.value = "";
    render();
    input.focus();
}

function render(){
    list.innerHTML = "";

    tasks.forEach((item) =>{
        const li = document.createElement("li");
        const dueDates = document.createElement("small");

        if(item.isEditing){
            const inputEl = document.createElement("input");
            inputEl.value = item.task;
            
            inputEl.focus();

            inputEl.addEventListener("keydown", (e)=>{
                if(e.key === "Enter"){
                    item.task = inputEl.value.trim();
                    item.isEditing = false;
                    render();
                }
            });

            li.appendChild(inputEl);

        }else{
            const textSpan = document.createElement("span");
            textSpan.textContent = item.task;
            li.appendChild(textSpan);

            if(item.dueDate){
                const dateSpan = document.createElement("small");
                dateSpan.textContent = item.dueDate;
                
                li.appendChild(dateSpan);
            }

            li.addEventListener("click", ()=>{
                item.isEditing = true;
                render();
            })
        }

        list.appendChild(li);
    });
}

addBtn.addEventListener("click", addTask);
input.addEventListener("keydown", (e)=>{
    if(e.key === "Enter"){
        addTask;
    }

});
