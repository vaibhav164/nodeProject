const https = require('https');
function getCalled (callback){
https.get("https://jsonplaceholder.typicode.com/posts/1",(res)=>{
    let data = ''
    res.on('data',(val)=>{
        data += val
    })

    res.on('end',()=>{
        console.log("Program is Ended")
        try{

            callback(null, JSON.parse(data))
        }catch (parseError){
            console.log("ParseERROR____",parseError)
        }
    })

    res.on('error',(err)=>{
        console.log("Encountered Error in inside res", err)
        callback(err, null)
    })

}).on('error',err=>{
    console.log("Got Error outside res", err)
    callback(err, null)
})
}

getCalled((error,result)=>{
    if(error){
        console.log(error)
    }else{
        console.log(result)
    }
})