// Labeling Functions (Inputs & Outputs)

// Here is a secret: for simple variables like let price = 79999, you don't even have to write : number—TypeScript is smart enough to guess it automatically.

// Where you must write labels is on functions, because TypeScript has no idea what someone might pass into your function later.

// A function has two places for labels:

// The input (inside the parentheses)
// The output (right after the parentheses—what the function returns)
// //          input label    output label
// //               ↓              ↓
// function greet(name: string): string {
//   return "Hello " + name;
// }

// greet("Rahul"); // ✅ Works! Returns "Hello Rahul"
// greet(999);     // ❌ Red error! 999 is a number, not a string

// Look how clean that is: anyone on your team (or an AI) immediately knows this function expects text and gives back text.



// Write a TypeScript function called doublePrice that:

// Takes one input called price (must be a number)
// Returns a number (price * 2)

let doublePrice = ( price : number ) : number  => {
   return price*2;
};

console.log(doublePrice(10)); // 20