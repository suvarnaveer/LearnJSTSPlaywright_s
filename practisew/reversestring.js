let str="Hello, World!";
let words=str.split(" ");
let result="";
for(let i=words.length-1;i>=0;i--){
    result+=words[i]+" ";
}
console.log(result.trim());