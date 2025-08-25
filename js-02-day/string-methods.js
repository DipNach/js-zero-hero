let example='Happy to Learn Javascript';
let example1="Sample Learning ";

let example2=`Hello ${example1}? ${example} ? new string`;
//String literals 
console.log(example2);
//uppercase
console.log("uppercase: ", example.toUpperCase())
//lowercase
console.log("lowercase: ",example.toLowerCase())
//split - converts our string to array, it needs sep
console.log("split: ", example2.split('?'))
//join - converts our array to string, it needs sep
console.log("join: ", ["hello","shiva"].join(','))

//trim
console.log("trim: ", example1)

//replace
console.log("replace: ", example.replace('to', 'from'));

//charAt
console.log("charAt: ", example.charAt(9));
//charCodeAt
console.log("charCodeAt: ", example.charCodeAt(9));
//concat
console.log("concat: ", example.concat(example1));

//startsWith 
console.log("startsWith: ", example.startsWith('S'));

//endsWith 
console.log("endsWith: ", example.endsWith('S'));

//search 
console.log("search: ", example.search('to'));

//repeat()
console.log("repeat: ", 'learn'.repeat(3));

//match() - substring or regex to match in main string
console.log("match: ", 'javascript learn'.match('learn'));

console.log("match reg-ex: ", 'learn javascript,Learn python'.match(/Learn/gi));
//indexOf()
console.log("indeOf: ", 'learn javascript,learning py,jv'.indexOf('py'));
//lastIndexOf()

//includes() - accepts substring and checks if substring is present in main string
//substring()








