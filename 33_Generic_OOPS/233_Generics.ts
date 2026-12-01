function getFirestResult<T>(result:T[]):T{

return result[0];
}

let result1 = getFirestResult<string>(["Hello", "World"]);
console.log(result1);

let result2 = getFirestResult<number>([1, 2, 3, 4]);
console.log(result2);       