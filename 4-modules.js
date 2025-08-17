/**** 1- Demo for Modules in Node */

const {vishal, arman} = require('./2-module1');
const introduce = require('./3-module2');

// console.log(names, introduce)

introduce(vishal)
introduce(arman)

/***module with no export but an called function in it will execute the function if the file 
 is imported using require below is an example
****/

require('./3b-modules2');