class TestRunner{
    static totalTests=0;
    static passedTests=0;
    constructor(name,passed){
        this.name=name;
        TestRunner.totalTests++;
        if(passed){
            TestRunner.passedTests++;
        }
    }
}

let t1=new TestRunner("test1",true);
let t2=new TestRunner("test2",false);
let t3=new TestRunner("test3",true);

console.log(TestRunner.totalTests);
console.log(TestRunner.passedTests);
console.log(t1.name);
console.log(t2.name);
console.log(t3.name);
console.log(TestRunner.totalTests);
