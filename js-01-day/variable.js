//Variable declaration and data types
let name="Javascript" // string
let isEasy=true; // boolean
let usage=90.99; //flot

const infoObj={name:"chat",remote:true};
console.log("infoObj>>>",typeof infoObj); // object

const info=()=>(Object.values({name:"chat",remote:true})) // function
console.log(typeof info());

const services=['chat-process','common-ui','chat-per'] // object
console.log(typeof services);

console.log(Array.isArray(services));

let x=20
console.log(typeof x);
x="siv"
console.log(typeof x);
x={name:"siv"}
console.log(typeof x);
const b=20;


//Function declaration and calling
//ES6 version
const square=(num)=> num*num;
const square1=(num)=> {
    return num*num
};

console.log(square(4),square1(5))





