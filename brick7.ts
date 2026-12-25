// Checking Before You Act (Type Narrowing)

// Here is a problem you will hit constantly in real apps: what happens when a function accepts a Union Type like string | number?

// TypeScript won't let you use string-only features (like .toUpperCase()) or number-only math on it right away, because it doesn't know which one it received yet.

// The fix is simple: check it with an if statement first. TypeScript reads your if check and automatically unlocks the right features inside each branch:

// function handleId(id: string | number) {
//   // ❌ id.toUpperCase() here would cause an error (what if id is a number?)

//   if (typeof id === "string") {
//     // ✅ TypeScript now KNOWS id is a string here
//     return id.toUpperCase();
//   } else {
//     // ✅ TypeScript now KNOWS id MUST be a number here
//     return id * 2;
//   }
// }

// You use this exact same habit for optional fields (Brick 5). Before doing math with product.discount, you check if (product.discount !== undefined)—and TypeScript immediately lets you use it safely.

// Your turn (Brick 7 check):
// Write a function called checkValue that:

// Takes one input called val with type string | number.
// If typeof val === "string", returns "Text: " + val.
// Else (it's a number), returns val + 10.


function checkValue (val : string | number) : string | number{

    if (typeof val === "string") return "Text: " + val;
    else return val + 10;
}