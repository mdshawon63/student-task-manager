let tasks=[];

function addTask(){

let title=document.getElementById("title").value;
let subject=document.getElementById("subject").value;
let priority=document.getElementById("priority").value;

if(title==""||subject==""){
alert("Fill all fields");
return;
}

tasks.push({
title:title,
subject:subject,
priority:priority,
completed:false
});

document.getElementById("title").value="";
document.getElementById("subject").value="";

displayTasks(tasks);
}

function displayTasks(arr){

let list=document.getElementById("taskList");

list.innerHTML="";

arr.forEach((task,index)=>{

list.innerHTML+=`
<div class="task ${task.completed?"completed":""}">
<h3>${task.title}</h3>
<p>Subject: ${task.subject}</p>
<p>Priority: ${task.priority}</p>
<p>Status: ${task.completed?"Completed":"Pending"}</p>

<button onclick="completeTask(${index})">
Complete
</button>

<button onclick="deleteTask(${index})">
Delete
</button>

</div>
`;

});

updateCounter();

}

function completeTask(index){
tasks[index].completed=true;
displayTasks(tasks);
}

function deleteTask(index){
tasks.splice(index,1);
displayTasks(tasks);
}

function filterTasks(type){

if(type=="all"){
displayTasks(tasks);
}

else if(type=="completed"){
displayTasks(tasks.filter(task=>task.completed));
}

else{
displayTasks(tasks.filter(task=>!task.completed));
}

}

function updateCounter(){

let total=tasks.length;

let completed=tasks.filter(task=>task.completed).length;

let pending=total-completed;

document.getElementById("total").innerText=total;

document.getElementById("completed").innerText=completed;

document.getElementById("pending").innerText=pending;

}

function updateTime(){

let now=new Date();

document.getElementById("datetime").innerHTML=
"Today:<br>"+now.toLocaleDateString()+"<br>"+now.toLocaleTimeString();

}

setInterval(updateTime,1000);

updateTime();

function toggleDarkMode(){
document.body.classList.toggle("dark");
}