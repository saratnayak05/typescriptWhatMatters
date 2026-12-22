// Labeling Objects (with type)

// In real apps, you rarely pass just one loose price or name around. You pass objects—bundles of data like a User, an Order, or a Product.

// Instead of labeling every field over and over, you create a blueprint once using the type keyword:

// // 1. Create the blueprint (convention: Capital first letter)
// type User = {
//   name: string;
//   age: number;
//   isAdmin: boolean;
// };

// // 2. Use that blueprint as a label
// let user1: User = {
//   name: "Rahul",
//   age: 22,
//   isAdmin: false
// };

// Here is why companies love this:

// If you accidentally type nmae: "Rahul" (a typo), TypeScript screams at you immediately.
// If you forget isAdmin, TypeScript reminds you it's missing.
// You can also use User directly in functions: function welcome(u: User): string { ... }.




// Create a blueprint called Product with three fields: name (string), price (number), and inStock (boolean).
// Create one variable called phone labeled as Product and fill it with values.

type Product = {
    name : string;
    price : number;
    inStock : boolean;
};

let phone : Product = {
    name : "iphone",
    price : 800000,
    inStock : true,
};


