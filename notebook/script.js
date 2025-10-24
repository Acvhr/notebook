
const not=document.getElementById("note");
const saved=document.querySelector(".save");
const noteList=document.querySelector("#noteList")
const firstcard=document.querySelector(".sidebar");

const clear=document.querySelector(".ghost");


let todos=[];
saved.addEventListener("click",savedTodoUI); 
document.addEventListener("DOMContentLoaded",pageloaded);
firstcard.addEventListener("click",removeTodoUIstorage);
clear.addEventListener("click",removeTodoallClear);
function pageloaded(){
    checkFromtodostorage();
    todos.forEach(function (todo){
        savedtodofromUI(todo);
    })
}


function savedTodoUI(e){
e.preventDefault();
if( not.value.trim()==""){
  alert("lütfen text kutularını doldurunuz");
  return;
}


let notvalue=not.value;
 savedtodofromUI(notvalue);
addFromstorageUI(notvalue);

 not.value="";


}


function savedtodofromUI(not){

                        //     <li class="list-group-item d-flex justify-content-between">Todo 1
                        //     <a href="#" class="delete-item">
                        //        <i class="delete-icon">&#128465;</i>
                        //     </a>
                        //  </li>
    
const li=document.createElement("li");
li.classList="list-group-item d-flex justify-content-between";
li.textContent=not;

const a=document.createElement("a");
a.href="#";
a.classList="delete-item";

const i=document.createElement("i");
i.classList="delete-icon";
i.innerHTML="&#128465;"

a.appendChild(i);
li.appendChild(a);
noteList.appendChild(li);

}


function addFromstorageUI(item){
    checkFromtodostorage();
    todos.push(item);
    localStorage.setItem("todos",JSON.stringify(todos));
}
function checkFromtodostorage(){
    if(localStorage.getItem("todos")===null){
        todos=[];
    }
    else{
        todos=JSON.parse(localStorage.getItem("todos"))
    }
}

function removeTodoUIstorage(e){
   if(e.target.className==="delete-icon"){
    const todo=e.target.parentElement.parentElement;

    todo.remove();
    removestorage(todo.firstChild.textContent.trim());
   
   }

}

function removestorage(remove){
    checkFromtodostorage();
    todos.forEach(function(todo,index){
        if(remove==todo){
            todos.splice(index,1);
                 
        }
   
    })
     localStorage.setItem("todos",JSON.stringify(todos));
   
}

function removeTodoallClear(){
    const el_listesi=document.querySelectorAll(".list-group-item");
if(el_listesi.length>0){
    for(let el of el_listesi){
        el.remove();
    }
}

todos=[];
localStorage.setItem("todos",JSON.stringify(todos));
}