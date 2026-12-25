// Typing async Functions (Promise)

// Brick 8 is done. Now for something you will write every single day in both frontend (calling an API) and backend (fetching from a database).

// Fetching data over the internet takes a split second—it isn't instant. In JavaScript, functions that wait for data use the async keyword. An async function doesn't hand you the final data immediately; it hands you a Promise (think of it like a restaurant order token: "I promise to bring you a number or a User as soon as it's ready").

// In TypeScript, you just wrap the return type inside Promise<...>:

// // Normal function -> returns string right now
// function getName(): string {
//   return "Rahul";
// }

// // Async function -> returns a Promise that will deliver a string
// async function fetchName(): Promise<string> {
//   return "Rahul";
// }

// It works with your custom blueprints too—for example, Promise<User> (will deliver one user) or Promise<Product[]> (will deliver a list of products from your database).

// Write an async function called getProductPrice that:

// Takes one input productId (number).
// Has the return type Promise<number>.
// Returns 999 inside the function.

async function getProductPrice( productId : number) : Promise<number> {
      return 999;
}
