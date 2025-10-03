const os = require("os")
console.log("os platform:",os.platform());
console.log("os type:",os.type());
console.log("os release:",os.release());
console.log("CPU architechture:",os.arch());
console.log("Total memory:",os.totalmem()/1024/1024);
console.log("Free memory:",os.freemem()/1024/1024);
console.log("Home directory:",os.homedir());
console.log("System uptime(seconds)",os.uptime());
console.log("CPUdetails:",os.cpus());









