let arr=[10,25,5,40,30];
let sortedArr=[...new Set(arr)].sort((a,b)=>b-a);
if(sortedArr.length >= 2){
    console.log(sortedArr[1]);
}else{
    console.log("There is no second largest element in the array.");
}