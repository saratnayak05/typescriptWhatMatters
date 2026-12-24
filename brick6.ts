// Brick 6: Union Types (|) — "Either This OR That"

// In TypeScript, the vertical bar | simply means OR.

// You'll use it in two super common ways:

// 1. Allowing more than one type
// Sometimes an ID from a database could be a number (101) or a string ("A-101"):

// let userId: string | number;

// userId = 101;     // ✅ Works
// userId = "A-101"; // ✅ Works
// userId = true;    // ❌ Red error! Not a string or number

// 2. Locking down exact allowed words (Used everywhere in real jobs)
// Imagine tracking an order's status. If you just type status: string, someone could accidentally write "shiped" (typo) or "banana", and TypeScript wouldn't stop them.

// Instead, you list the exact allowed words using |:

// type OrderStatus = "pending" | "shipped" | "delivered";

// let myOrder: OrderStatus = "shipped"; // ✅ Works
// let badOrder: OrderStatus = "shiped"; // ❌ Red error! Catches the typo instantly

// This is how production teams handle user roles, payment statuses, button themes ("dark" | "light"), and API states.


// Your turn (Brick 6 check):

// Create a type called Role that only allows "admin", "user", or "guest".
// Create a User blueprint with name (string) and role (Role).
// Create one variable called me labeled as User and fill it in.

type Role = "admin" | "user" | "guest";
type User = {
    name : string;
    role : Role;
};

let me : User = {
    name : "Jhone Doe",
    role : "user"
};