const fs = require("fs")
fs.readFile("fs.txt","utf8",(err,data)=>{
    if (err){
        throw err
    }
    console.log(data);
    
    console.log("Shilja you have created a file successfully");
    
})
fs.writeFile("newfile.txt","Shilja you created a newfile",(err)=>{
    if (err){
        console.log("error:",err);
        return
        
    }
    console.log("file written successfully");
    
})


try{
    const data = fs.readFileSync("newfile.txt","utf8")
    console.log("Data:",data);
    
}catch(err){
    console.log("error:",err);
    
}

fs.appendFile("newfile.txt", "i appended this text",(err)=>{
    if (err){
        console.log("erre:",err);
        
    }
    console.log("file written successfully");
    
})


fs.writeFile("dlt.txt","uegruiygfugsfkjgfjs",(err)=>{
    if(err){
        console.log(err);
        
    }
    console.log("created dlt file successfully");
    
})

fs.unlink("dlt.txt",(err)=>{
    if(err){
        console.log(err);
        
    }
    console.log("deleted successfully");
    
})