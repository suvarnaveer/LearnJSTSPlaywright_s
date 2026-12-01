let a={status:"active"};
let b=a;
b.status="inactive";
console.log(a.status);   //CALL BY REFERENCE


let user1={name:"pramod",address:{city:"Delhi"}};
let copy1={...user1};
copy1.name="dutta";
copy1.address.city="Mumbai";
console.log(user1.name);
console.log(user1.address.city);  //CALL BY REFERENCE


let user2={name:"pramod",address:{city:"Delhi"}};
let copy2=structuredClone(user2);
copy2.name="dutta";
copy2.address.city="Mumbai";
console.log(user2.name);
console.log(user2.address.city);  //CALL BY VALUE