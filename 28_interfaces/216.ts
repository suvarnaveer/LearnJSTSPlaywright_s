interface Excecutable {
    name: string;
    run(): void;
    getStatus(): string;
}

class Task implements Excecutable {
    name: string;
    private status: string;

    constructor(name: string) {
        this.name = name;
        this.status = "Not Started";
    }

    run(): void {
        this.status = "Running";
        console.log(`${this.name} is now running.`);
    }

    getStatus(): string {
        return this.status;
    }
}

const myTask = new Task("My Task");
console.log(myTask.getStatus()); // Not Started
myTask.run(); // My Task is now running.
console.log(myTask.getStatus()); // Running