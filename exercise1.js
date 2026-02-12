// Exercise 1: Simple To-Do List Application
var myTasks = [];
// addTask adds a task to the list and returns the new length of the list
var addTask = function (task) {
    myTasks.push(task);
    console.log(task + " has been added to the list");
    return myTasks.length;
};
// listAllTasks lists all the tasks in the list
function listAllTasks() {
    for (var i = 0; i < myTasks.length; i++) {
        console.log("Task  " + i + ": " + myTasks[i]);
    }
}
// deleteTask removes a task from the list and returns the new length of the list
function deleteTask(task) {
    var index = myTasks.indexOf(task);
    if (index > -1) {
        myTasks.splice(index, 1);
        console.log(task + " has been removed from the list");
    }
    else {
        console.log(task + " is not in the list");
    }
    return myTasks.length;
}
// Test
addTask("Work");
addTask("Eat");
listAllTasks();
deleteTask("Work");
listAllTasks();
