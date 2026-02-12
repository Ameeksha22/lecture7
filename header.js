let http=require('http');
let server=http.createServer((req,res)=>{
    let header=req.headers.authorization;
    let secret="thisissecreate";
    if(!header){
        res.statusCode=400;
        res.write("kindly enter the secrte key");
        res.end();
        return;
    }
    if(header==secret){
        res.statusCode=201;
        res.write("welcom user ");
        res.end();
        return;
    }
    else{
        res.statusCode=401;
        res.write("invalid user!");
        res.end();
        return;
    }

    // console.log(req.headers);
    // console.log(res.headers);
    // res.write("http server");
    // res.end();
})
server.listen(3001,()=>{
    console.log("server is running at port 3001");
})


















//header-> carries extra info

























// //how to create header.....types of header-> request, response ,representation,payload,
// const { log } = require('console');
// let http=require('http');
// let server=http.createServer((req,res)=>{
//     let header = req.headers['authorization'];
//     let secret="this is secret";
//     if(!header){
//         res.statusCode=400;
//         res.write("kindly enter secret key first");
//         res.end();
//     }
//     if(header==secret){
//         res.statusCode=201;
//         res.write("welcome user");
//         res.end();
//         return;
//     }
//     else{//user ki trf s wrong....koi bhi key shi wali key k alava
//         res.statusCode=401;
//         res.write("invalid user !");
//         res.end();
//         return ;
//     }
//     //res.statusCode=201;//201 created
//     // res.statusCode=204;//204 no content
//     // console.log(req.headers);
//     // console.log(res.headers);
//     // res.write("http server");
//     // res.end();
// })
// server.listen(3001,()=>{
//     console.log("server running at port 3001");
// })




