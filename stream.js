const fs = require("fs")
const readable = fs.createReadStream("fs.txt",{encoding:"utf8"})
readable.on("data",(chunk)=>{
    console.log("New chunk recieved");
    console.log(chunk);
    
    
})
readable.on("end",()=>{
    console.log("Finished reading the file");


    
})
readable.on("error",(err)=>{
    console.error("Error reading file:",err);
    
})

const writable = fs.createWriteStream("newfile.txt")
writable.write("hello Shilja\n")
writable.write("This text is written using a writable stream")
writable.end()


const zlib = require("zlib")
const readables = fs.createReadStream("fs.txt")
const compressed = fs.createWriteStream("fs.txt.gz")
readables.pipe(zlib.createGzip()).pipe(compressed)
console.log("file compressed successfully");
