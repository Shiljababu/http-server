const path = require("path")
const fileName = "C:\Users\hp\Desktop\Devxtra\WEEK4\modules\newfile.txt"
console.log("Directory Name:",path.dirname(fileName));
console.log("File name:",path.basename(fileName));
console.log("Extension:",path.extname(fileName));
console.log("Parse Object:",path.parse(fileName));
console.log("Join paths:", path.join(__dirname,"folder","file.txt"));



