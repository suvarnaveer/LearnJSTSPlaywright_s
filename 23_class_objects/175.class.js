class Person{
    //Attributes

    #name;
    #age;
    #rollNo;
    #phoneNo;

    constructor(){
        console.log("I will be called when object is created");
    }
    eat(){}
    sleep(){}
    //behaviors
}

const p1=new Person();  //const means only one time reference assignment is possible, but the object can be modified
