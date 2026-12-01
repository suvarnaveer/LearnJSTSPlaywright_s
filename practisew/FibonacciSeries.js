let n=10;
let a=0;
let b=1;
console.log("fibonacci series is:");
console.log(a);
console.log(b);
for(let i=0;i<=n;i++){
    console.log(a);
let next=a+b;
a=b;
b=next;
}