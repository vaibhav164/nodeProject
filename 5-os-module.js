const os = require('os')

/****Some of the usefull use of this module is as below */
// console.log(os.userInfo())
// console.log(os.uptime())
// console.log(os.type())

const OSDetails ={
    OSType:os.type(),
    totalMemory: os.totalmem(),
    freeMemory: os.freemem(),
    release:os.release()
}
console.log(OSDetails)
module.exports = OSDetails