// Labeling Lists (Arrays)

// In real apps, you rarely deal with just one product or one user—you deal with a list (an array), like a shopping cart or search results from a database.

// To label a list in TypeScript, just stick [] right after any type:

// string[] — a list of strings (["shirt", "shoes"])
// number[] — a list of numbers ([100, 250, 500])
// Product[] — a list of Product objects (using the exact blueprint you just made!)
// let tags: string[] = ["electronics", "sale"];

// // A list where EVERY item must follow your Product blueprint
// let wishlist: Product[] = [
//   { name: "iPhone", price: 79999, inStock: true },
//   { name: "AirPods", price: 19999, inStock: false }
// ];

// If someone accidentally tries to push a random string like "hello" into wishlist, TypeScript blocks it immediately because it only accepts Product objects

// Your turn (Brick 4 check):

// Create a variable called scores labeled as a list of numbers (number[]) with any 3 numbers.
// Create a variable called cart labeled as Product[] with 2 products inside it (watch those commas!).

let scores : number[] = [10,20,30];

let cart : Product[] = [
    {name : "iphone" , price : 80000, inStock: true},
    {name : "macbook" , price : 180000, inStock: true}
]