hey yo , learn typscript what matters. Before learn that u have to knew javascript little bit 



imagine  you have a box labeled 

In normal JavaScript, you can accidentally throw a pizza, a number, or nothing into that box. JavaScript won't stop you your app will just crash later when someone tries to call the pizza.


In TypeScript, you put a strict label on the box. If you try to put text where a number belongs, your code editor immediately puts a red underline under it and says, "Hey, wrong thing in this box!" before you even run your code.


That's literally it. TypeScript is just JavaScript with labels so you catch silly mistakes early.



-TYPESCRIPT

// You tell TypeScript: "price MUST be a number"
function addTax(price: number) {
  return price + 10;
}

addTax(100);     // Works fine! Gives 110.
addTax("hello"); // Red error line immediately! You can't add tax to a word.


In regular JavaScript, addTax("hello") would silently turn into "hello10" and break your app. TypeScript catches it on the spot.