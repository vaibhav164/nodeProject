const path = require('path');
// console.log(path)

/**Example of path.join */

const FilePath = path.join('./content','subcontent','demo.txt'); 
// console.log(FilePath)//O/P-> content/subcontent/demo.txt

console.log(path.resolve('./content','subcontent','demo.txt'))