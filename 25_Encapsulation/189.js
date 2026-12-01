class Car{
    #engine;
    constructor(name,engineName){
        this.name=name;
        this.#engine=engineName;

    }

    getEngine(){
        return this.#engine;
    }

    setEngine(changeName){
        this.#engine=changeName;
    }
}

let tesla=new Car("tesla","v8");
console.log(tesla.getEngine());
tesla.setEngine("v9");
console.log(tesla.getEngine());
// This will throw an error because #engine is private and cannot be accessed outside the class.