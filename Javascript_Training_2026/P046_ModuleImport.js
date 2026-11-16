/*

no reference object 
null object are always been deleted from memory
by garbage collector first

Heap memory will inform to JS engine to 
delete the object from memory
gc() will delete the object from memory 
if there is no reference to that object

what ia a Module?
Simple js file that contains code you want to use somewhere else.

math.js -> this is a module that contains some math functions
Benefits:
Reuse code
Keep files small and organized
Avoid global variable pollution
Share functions, classes, and variables between files

what is Export?
Export allows a module to make part of its code available 
for other files

There are two types of exports:
1. Named Exports
just add a keywork `export` before the variable, function, 
or class you want to export.
export const name = "John";
export function sayHello() {
  console.log("Hello!");
}   

2. Default Exports  : Group export 
all the code you want to export
Group all the code you want to export 
into a single object and 
export that object as the default export of the module.
export default {
  name: "John",     

    sayHello: function() {
    console.log("Hello!");
    }



*/
import { studentInfo, pi } from './P045_ModuleExport.js'; //importing the class from module
//import { studentInfo } from './P045_ModuleExport.js'; //importing the class from module
import test from './P045_ModuleExport.js'; //importing the function from module
//import all data from module

import * as data from './P045_ModuleExport.js'; //importing the class and function from module
import {Employee} from './P035_ClasslevelObject.js'; //importing the class from module

//object
let s1 = new data.studentInfo (1, "John"); //This line automoticlly deleted by gc
s1.getInfo(); //ReferenceError: studentInfo is not defined
//test()

data.default();

/*Student Id is : 1
Student Name is : John
*/

console.log("----------------");
console.log("Value of pi is : ", data.pi); //Value of pi is :  3.14
console.log("----------------");
let s2 = new Employee(121, "Kiran", "India", "Dev", 800000);
s2.getInfo();

//to import any default export, we can use any name we want.
//import test from './P045_ModuleExport.js'; //importing the function from module

