function placeorder(item, callback){
    console.log("order placed for item "+item);
    callback();
}

function processorder(){    
    console.log("order processed");
}

placeorder("pizza", processorder);

placeorder("burger",function(){
    console.log("order processed1");
});

placeorder("pasta",()=>{
    console.log("order processed2");
})