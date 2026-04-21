const list = document.getElementById("list");

let items = ["APPLE", "BANANA", "GRAPES"];
let draggedIndex = null;

function render(){
    list.innerHTML = "";

    items.forEach((item, index) =>{
        const li = document.createElement("li");
        li.textContent = item;
        li.draggable = true;

        li.addEventListener("dragstart", ()=>{
            draggedIndex = index;
            li.style.opacity = "0.5";
        });

        li.addEventListener("dragover", (e)=>{
            e.preventDefault();
        });

        li.addEventListener("drop", ()=>{
            let targetIndex = index;

            let temp = items[draggedIndex];
            items[draggedIndex] = items[targetIndex];
            items[targetIndex] = temp;

            render();
        });

        li.addEventListener("dragend", ()=>{
            li.style.opacity = "1";
        });

        list.appendChild(li);

    });
}

render();