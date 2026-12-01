let a=5;
let b=5;
let c=5;

if(a<=0 || b<=0 || c<=0) {
    console.log("Invalid input");
}else if(a==b && b==c) {
    console.log("Equilateral triangle");
}else if(a==b || b==c || a==c) {
    console.log("Isosceles triangle");
}else {
    console.log("Scalene triangle");
}