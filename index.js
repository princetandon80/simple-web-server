const http = require("http");
const fs =require("fs");
const my_server = http.createServer((req,res)=>{
    console.log("New Request received.");
    const log=`${Date.now()}:New Req Received\n`;
    fs.appendFile("log.txt",log,(err,data)=>{
    console.log(req.headers)
    console.log(req)
    res.end("Hello from server");

    })
  
});

my_server.listen(8000,()=>console.log("server started"));


// To create express setup 
// cd my-app
// npm init -y
// npm install express