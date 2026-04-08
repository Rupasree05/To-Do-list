var input=document.querySelector('#textname')
var button=document.querySelector('#btn')
var taskList=document.querySelector('#task')

btn.addEventListener("click", function () {

    var taskValue = input.value;

    if (taskValue === "") {
        alert("Please enter a task");
        return;
    }

    var li = document.createElement("li");
    li.innerText = taskValue;

    li.addEventListener("click", function () {
        li.remove();
    });

    taskList.appendChild(li);

    input.value = "";
});