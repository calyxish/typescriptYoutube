// Function for creating adding numbers
function add(number : number){
    return "\nThe sum of two numbers " + (number +2);
}

console.log(add(5));

//  Function for creating multiplying numbers
function multiplying(number1: number,number2: number){
    return "\nThe multiplication of two numbers " + (number1 * number2);
}

console.log(multiplying(5,6));

// Function for converting string to uppercase
function getUpper(val : String){
    return val.toUpperCase();
}

console.log(getUpper("calyx ish"));

function signUpUser(name: string, email: string, isPaid: boolean){
    console.log(`\nUser signed up with the name: ${name}, email: ${email}, paid status: ${isPaid}`);
}


// Function for logining in user
let loginUser = (name: string, email: string, isPaid: boolean  = false) => {    
}
loginUser("Calyx Ish", "calyxish07@gmail.com")
signUpUser("Calyx Ish", "calyxish07@gmail.com", true);

// hot write a better function
// function getValue(myVal: string):boolean{
//     if(myVal > 5){
//         return true;
//     }
//     return "200 OK";
// }

const getHello = (s: string): string => {
    return ""; 
}

const heros = ["thor", "spiderman", "ironman"]; // typescript will automatically infer the type as string[]
// const heros = [1,2,3];                       // typescript will automatically infer the type as number[]

heros.map((hero): string => {
    return `hero is ${hero}`;   }
);

function consoleError(errmsg: string): void{
    console.log(errmsg);
}

function handleError(errmsgHandler: string): never{
    throw new Error
}


export {add, multiplying, getUpper, signUpUser};