class TaskRenderer {
    render(task) {
        throw new Error("Méthode non implémentée");
    }
}

class WorkRenderer extends TaskRenderer {
    render(task) {
        return `<li style="color:white; background:red">${task.title}</li>`;
    }
}

class HomeRenderer extends TaskRenderer {
    render(task) {
        return `<li style="color:white; background:blue">${task.title}</li>`;
    }
}

class OtherRenderer extends TaskRenderer {
    render(task) {
        return `<li style="color:white; background:green">${task.title}</li>`;
    }
}

class TaskView {
    constructor() {
        this.app = document.getElementById("app");
    }

    render(tasks) {
        const getRenderer = (category) => {
            if (category === "travail") return new WorkRenderer();
            if (category === "maison") return new HomeRenderer();
            return new OtherRenderer();
        };

        this.app.innerHTML = `
            <h1>Ma liste de tâches</h1>

            <form id="task-form">
                <input type="text" id="task-input" placeholder="Entrez une tâche">

                <select id="task-category">
                    <option value="travail">Travail</option>
                    <option value="maison">Maison</option>
                    <option value="divers">Divers</option>
                </select>

                <button type="submit">Ajouter</button>
            </form>

            <ul>
                ${tasks.map(task => getRenderer(task.category).render(task)).join("")}
            </ul>
        `;
    }

    bindAddTask(handler) {
        const form = document.getElementById("task-form");

        form.addEventListener("submit", event => {
            event.preventDefault();

            const input = document.getElementById("task-input");
            const category = document.getElementById("task-category").value;

            handler(input.value, category);
            input.value = "";
        });
    }
}