const fileSystem = require('fs');
const {readFileSync, writeFileSync} = require('fs');
const {readFile, writeFile} = require('fs')

const read1 = readFileSync('./content/subcontent/demo.txt','utf8')
const read2 = readFileSync('./content/subcontent/demo2.txt', 'utf8')
// console.log(read1,read2)
// writeFileSync('./content/subcontent/mayFirst_creted_file.txt',`This is result:${6}\n`,{flag:'a'})

readFile('./content/subcontent/demo.txt', 'utf8', (err, result)=>{
if(err){
    console.log(err)
    return
}
const result1 = result;
readFile('./content/subcontent/demo2.txt','utf8', (err1,result2)=>{
if(err1){
    console.log('Error in secont file', err1)
    return
} 
console.log(result2,`\n${result1}`)
return
})
})

writeFile('./content/subcontent/newFile.txt',"New file is crented using readFile method of module fs",(err, result)=>{
    if(err){
        console.log(`Error in wirint newFile ${err}`)
        return
    }
    console.log("*******",result)
})