// Optional Fields (?)

// In real frontend and backend apps, not every piece of data is always present. For example, a user might fill out their bio, or they might leave it blank. A product might have a discount, or it might not.

// Right now, if you put bio: string in a blueprint, TypeScript forces you to include it every time.

// To make a field optional, just add a question mark ? right before the colon ::

// type User = {
//   name: string;
//   email: string;
//   bio?: string; // Optional! You can include it or leave it out
// };

// let u1: User = { name: "Rahul", email: "r@test.com", bio: "Learning TS" }; // ✅ Works
// let u2: User = { name: "Amit", email: "a@test.com" };                      // ✅ Also works!

// This is everywhere in React components (optional props) and backend APIs (optional fields in a form).


// Your turn (Brick 5 check):

// Write the Product blueprint again (name, price, inStock), and add an optional discount field that must be a number.
// Create two variables: item1 (with a discount) and item2 (without a discount).

type Product1 = {
  name: string;
  price: number;
  inStock: boolean;
  discount ?: number;
};

let item1: Product1 = {
  name: "Laptop",
  price: 1200,
  inStock: true,
};

let item2: Product1 = {
  name: "Smartphone",
  price: 800,
  inStock: false,
  discount: 10,
};
