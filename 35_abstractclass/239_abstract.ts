abstract class BaseTest{
    protected testName: string;
    constructor(testName: string){
        this.testName = testName;
    }   
abstract runTest(): void;
loan():void{
    console.log(`Loan is processed for ${this.testName}`);      
}
}

class tests extends BaseTest{
    constructor(testName: string){
        super(testName);
    }
    runTest(): void {
        console.log(`Running test for ${this.testName}`);
    }
}

let test1 = new tests("Login Test");
test1.runTest();
test1.loan();