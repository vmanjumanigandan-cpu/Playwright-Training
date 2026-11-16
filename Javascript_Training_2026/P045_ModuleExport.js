/*
Inside the module, we can define variables, functions, and classes that we want to export. We can use the `export` keyword to make them available for import in other modules.4
*/
//name export
export class studentInfo
{
    id;
    fname;

    constructor(id,name)
    {
        this.id = id;
        this.fname = name;
    }

    getInfo ()
    {
        console.log("Student Id is : " + this.id);
        console.log("Student Name is : " + this.fname);
    }
}

export default function test()
{
    console.log("This is a test function");
}

export const pi = 3.14;

//export { test, studentInfo, pi }; //exporting the function and class and variable
/*default export

module can have only one default export. 
We can use the `export default` keyword
to define the default export. 
The default export can be a variable, 
function, or class. 
We can import the default export using any name we want.

export default function sayHello() {
    console.log("Hello!");
}
// not required in playwright

*/
