// interface vs type (And Reusing Blueprints)

// When you open real React or Node.js projects, you will see the word interface everywhere right next to type. Beginners always get stressed wondering what the difference is. Here is the simple truth:

// For object blueprints, interface and type do almost the exact same job. The only visual difference is that interface does not use an = sign:

// // With type (what you already know)
// type User = {
//   name: string;
//   email: string;
// };

// // With interface (no '=' sign)
// interface User {
//   name: string;
//   email: string;
// }
// Why interface is awesome: extends

// In real apps, you often have a base blueprint and a bigger version of it—like a regular User and an Admin (who has everything a User has, plus extra powers).

// Instead of copy-pasting name and email again, you use extends to copy everything from User automatically:

// interface User {
//   name: string;
//   email: string;
// }

// // Admin automatically gets name and email, PLUS role
// interface Admin extends User {
//   role: "admin";
// }

// let superUser: Admin = {
//   name: "Rahul",
//   email: "rahul@test.com",
//   role: "admin"
// };
// Simple Rule for Real Jobs
// Use interface for object blueprints (especially when one builds on another with extends).
// Use type for unions ("pending" | "shipped") or non-object types (string | number).


// Your turn (Brick 8 check):

// Create an interface called User with name (string) and email (string).
// Create an interface called Admin that extends User and adds canDelete (boolean).
// Create one variable called boss labeled as Admin and fill in all 3 fields.

interface User {
    name : string;
    email : string;
};

interface Admin extends User {
    canDelete : boolean;
};

let boss : Admin = {
    name  : "Jhon Doe",
    email : "xyz@mail.com",
    canDelete : false
};