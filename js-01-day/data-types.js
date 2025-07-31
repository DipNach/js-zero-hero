
// Datatypes:
// Non Primitive Data Type
// Object, Array - are type of 'object'
// Primitive Data Type
// Number - 1,-2,3.4
// String -'qwawwq',"Hello"
// null - Empty value - abc:number = 100 - Number 
// undefined - let wwf , const wwf="value"
// Boolean true
// Symbol - Introduced in latest version of js ES6-7
// Unique and cannot be changed

const num = 100;
const value1 = Symbol('siva');
const value2 = Symbol('siva');
console.log(value1==value2); //false
console.log(value2.description == value1.description); //true
console.log(value2.description);// siva

// Mutate const using object and array
const a={name:"siva"};
console.log("Before Mutate Object::", a)
a.name='Dip';
console.log("After Mutate Object::", a)
const a1 =[100,200];
console.log("Before Mutate Array::", a1)
a1[1]=300;
console.log("After Mutate Array::", a1)


/** Variable Declaration */
// A valid JavaScript variable name must follow the following rules:
// A JavaScript variable name should not begin with a number.
// A JavaScript variable name does not allow special characters except dollar sign and underscore.
// A JavaScript variable name follows a camelCase convention.
// A JavaScript variable name should not have space between words.
// Example:

let firstName
let name
let capital_city
let num1
let num_1
let _num_1

console.log(typeof 'steru') // string
console.log(typeof 5) // number
console.log(typeof true) // boolean
console.log(typeof null) // object type
console.log(typeof undefined) // undefined