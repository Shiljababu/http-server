// const http = require("http")
// const server = http.createServer((req,res)=>{
//     res.writeHead("200",{'contentType':'text/plain'})
//     message("server created successfully")
//     res.end()
// })
// server.listen(3000,()=>{
//     console.log("server started running at port 3000");
    
// })



const http = require("http")
const server = http.createServer((req,res)=>{
    let status = 200
    let message = ''
    if (req.url == '/'){
        message=("This is the home page")
    }
    else if(req.url=='/about'){
        message=('this is the about page')
    }
    else if(req.url=='/contact'){
        message=("this is a contact page")
    }else{
        status = 404
        message=("404 error")
        
    }
    res.writeHead(status,{'Content-Type':'text/plain'})
    res.write(message)
    res.end()
})
server.listen(3000,()=>{
    console.log(`server started running at http://localhost:${3000}`);
    
})