/*
what is encapulation?

It is binding of data and function together into a
single unit called class. 
It is one of the fundamental concept of OOPs.

Purpose
=========
- Data Hiding/Secuity

Examples
========

- Capsule,ATM pin number, Password
- In Automation Testing in Page object model 
we use Encapsulation 
Encapsulaion  = private data + public methods
=========================
- In JS we can use private data and public methods
- We can use private data using # symbol before the variable name
- We can access the private data using public methods

How to implement in JS
======================

- hide the data using private vriable/data
- use # symbol to declare private data in js
- so access that private data using getters() and setters() methods
- private data can be accessed only within the class

=========================
- Getters() - starts with get prefix and it will help to get the data
used to get the value of private data
- Setters() - starts with set prefix and it will help
 to set the value of private data
*/

export class EmployeeData
{
 //by default everything is public
 eid;
 ename;
   
 //private data - salary
    #salary;
constructor(id, name)
    {
        this.eid = id;
        this.ename = name;
        //this.#salary = salary;
    }

    getData()
    {
        console.log("Emp ID: ",this.id);
        console.log("Emp Name: ",this.name);
        
    }
}