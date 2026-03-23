class TaskController {
    constructor(model, view) {
        this.model = model;
        this.view = view;

        this.updateView();
        this.view.bindAddTask(this.handleAddTask.bind(this));
    }

    handleAddTask(title, category) {
        this.model.addTask(title, category);
        this.updateView();
        this.view.bindAddTask(this.handleAddTask.bind(this));
    }

    updateView() {
        const tasks = this.model.getTasks();
        this.view.render(tasks);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    new TaskController(new TaskModel(), new TaskView());
});