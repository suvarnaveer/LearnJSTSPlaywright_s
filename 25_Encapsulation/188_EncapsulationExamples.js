class Person{
    #child1;
    #child2;
    constructor(name,c1,c2){
        this.name=name;
        this.#child1=c1;
        this.#child2=c2;
    }

    getChild1(){
        return this.#child1;
    }

    setChild1(changeName){
        this.#child1=changeName;
    }

    getChild2(){
        return this.#child2;
    }

    setChild2(changeName){
        this.#child2=changeName;
    }
}

let p=new Person("pramod","Amit","Rohit");
//console.log(p.getChild1());
p.setChild1("AmitDutta");
console.log(p.getChild1());
console.log(p.getChild2());
// This will throw an error because #child1 is private and cannot be accessed outside the class.