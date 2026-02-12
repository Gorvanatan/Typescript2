// Exercise 2: Classes and Interfaces in TypeScript
interface myInterface {
    myTasks: string[];
    addTask(task: string): number;
    listAllTasks(): void;
    deleteTask(task: string): number;
}

class Tasks implements myInterface {
    myTasks: string[] = [];

    // addTask adds a task to the list and returns the new length of the list
    addTask(task: string): number {
        this.myTasks.push(task);
        console.log(task + " has been added to the list");
        return this.myTasks.length;
    }
 
    // listAllTasks lists all the tasks in the list
    listAllTasks(): void {
        for (let i = 0; i < this.myTasks.length; i++) {
            console.log("Task " + i + ": " + this.myTasks[i]);
        }
    }

    // deleteTask removes a task from the list and returns the new length of the list
    deleteTask(task: string): number {
        let index: number = this.myTasks.indexOf(task);

        if (index > -1) {
            this.myTasks.splice(index, 1);
            console.log(task + " has been removed from the list");
        } else {
            console.log(task + " is not in the list");
        }

        return this.myTasks.length;
    }
}

// Test
let todo = new Tasks();
todo.addTask("Work");
todo.addTask("Eat");
todo.listAllTasks();
todo.deleteTask("Work");
todo.listAllTasks();
