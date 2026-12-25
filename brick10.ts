// Generics (<T>) — Blueprints with a Blank Slot

// People act like "Generics" is some scary advanced topic, so here is a secret: you literally just used one in Brick 9.

// Look at Promise<number> that you just wrote. A Promise doesn't care if it delivers a number, a string, or a User—those angle brackets < > are just a blank slot where you plug in whatever type you need.

// You can put that exact same blank slot in your own blueprints using <T> (T is just short for Type—a placeholder waiting to be filled in):

// // T is a blank slot waiting for whatever type you plug in later
// type ApiResponse<T> = {
//   success: boolean;
//   data: T;
// };

// // Plug 'string' into T -> data MUST be a string
// let loginResponse: ApiResponse<string> = {
//   success: true,
//   data: "Welcome back!"
// };

// // Plug 'number' into T -> data MUST be a number
// let scoreResponse: ApiResponse<number> = {
//   success: true,
//   data: 95
// };

// Without <T>, you would have to copy-paste separate StringResponse, NumberResponse, and UserResponse blueprints all over your app. With <T>, you write one reusable blueprint and reuse it everywhere across your backend and frontend.



// Create a generic blueprint called Box<T> with one field: value of type T.
// Create a variable called numBox labeled as Box<number> and put any number in value.
// Create a variable called textBox labeled as Box<string> and put any text in value.

interface Box<T> {
    field: T;
};

let numBox : Box<number> = {
    field: 78
};


let textBox : Box<string> = {
    field: "gold"
};
