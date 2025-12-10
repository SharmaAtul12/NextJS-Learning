// Function 
function add (a: number, b : number) : number {
  return a+b
};
add(5, 5)

// Default Parameter In Function 
function greet (name : string, prefix : string = "Hi") : string {
  return `${prefix} , ${name}`
}

// Type ALiases For Function 
type mathFn = (a : number , b : number) => number;
const addition : mathFn = (a,b) =>  a+b // Arrow Function

// Defining Object Type
type User = {
  name : string,
  age ?: number,
  ID : number
};


let p1 : User = {
  name: "Atul",
  age : 20,
  ID : 22
};

let p2 : User = {
  name : "Rohit",
  ID : 45
}

// Generics

function log <T> (a : T , b : T) {
  console.log(a);
  console.log(b);
}

log<number>(5,5)

// Global Declaration =>Make This File In SRC As Named = types.d.ts
// Yha Par ham Globally TYPES and INTERFACES define kar dete hai And Apne Project Mm Unhe Kabhi Bhi Use Kar Skte Hai 

let v1 : Person = {
  name : "Atul",
  age : 20
}
