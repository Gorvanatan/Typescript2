var Tasks = /** @class */ (function () {
    function Tasks() {
        this.myTasks = [];
    }
    // addTask adds a task to the list and returns the new length of the list
    Tasks.prototype.addTask = function (task) {
        this.myTasks.push(task);
        console.log(task + " has been added to the list");
        return this.myTasks.length;
    };
    // listAllTasks lists all the tasks in the list
    Tasks.prototype.listAllTasks = function () {
        for (var i = 0; i < this.myTasks.length; i++) {
            console.log("Task " + i + ": " + this.myTasks[i]);
        }
    };
    // deleteTask removes a task from the list and returns the new length of the list
    Tasks.prototype.deleteTask = function (task) {
        var index = this.myTasks.indexOf(task);
        if (index > -1) {
            this.myTasks.splice(index, 1);
            console.log(task + " has been removed from the list");
        }
        else {
            console.log(task + " is not in the list");
        }
        return this.myTasks.length;
    };
    return Tasks;
}());
// Test
var todo = new Tasks();
todo.addTask("Work");
todo.addTask("Eat");
todo.listAllTasks();
todo.deleteTask("Work");
todo.listAllTasks();
