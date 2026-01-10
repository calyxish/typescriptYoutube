// const user: (string | number)[] = ['Alice', 30, 'Engineer', 50000];

let tUser: [string, number, boolean]

tUser = ['Bob', 25, true];

let rgb: [number, number, number] = [255, 0, 0];

type User1 = [number, string];

const newUser : User1 = [1, 'Charlie']; 

newUser[1] = 'Dave';

// newUser[2] = 'Extra'; // Error: Tuple type '[number, string]' of length '2' has no element at index '2'. 
