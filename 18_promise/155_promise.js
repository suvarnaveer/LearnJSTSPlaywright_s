let apiCall=new Promise(function(resolve,reject){
    resolve({status:200, body:"success"});
}
);

apiCall.then(function(response){
    console.log(`Response status : ${response.status}`);
    console.log(`Response body : ${response.body}`);
}
).catch(function(error){
    console.log(`Error : ${error}`);
}
);
