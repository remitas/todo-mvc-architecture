class Task {
    constructor(title) {
        this.id = Date.now();
        this.title = title;
    }
}

class AdvancedTask extends Task {
    constructor(title, category) {
        super(title);
        this.category = category;
    }
}

class TaskModel {
    constructor() {
        if (TaskModel.instance) {
            return TaskModel.instance;
        }

        this.tasks = [];
        TaskModel.instance = this;
    }

    addTask(title, category) {
        if (title.trim() === "") return;

        const task = new AdvancedTask(title, category);
        this.tasks.push(task);
    }

    getTasks() {
        return this.tasks;
    }
}