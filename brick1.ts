//   :

// In real apps (frontend or backend), almost all your simple data is one of three things:

// string — text inside quotes ("Rahul", "hello@gmail.com")
// number — any number (25, 99.5, -10)
// boolean — only true or false (like a light switch: is the user logged in?)

// To put a label on a variable in TypeScript, you just add a colon : and the label right after the variable name:

// let name: string = "Rahul";
// let age: number = 22;
// let isLoggedIn: boolean = true;

// Now watch what TypeScript does to protect you:

// age = 23;       // ✅ Allowed (23 is a number)
// age = "twenty"; // ❌ Red error! TypeScript stops you because "twenty" is a string, not a number.



// TASK

// Imagine you're building a shopping app. Write 3 TypeScript variables with the right labels for:

// A product name ("iPhone")
// A product price (79999)
// Whether it is in stock (true)

let Name : string = "iphone";
let price : number = 79999;
let inStock : boolean = true;