type User = {
    readonly  _id: String;
    name: string;
    email: string;
    isAlive: boolean;
    creditCardDetails?: number; // this property is optional

};      

// function createUser(user: User) {} 
// we can use a variable of type User as well

let myUser: User = {
    _id: "1234", // readonly property
    name: "Calyx Ish",
    email: "calyxish.gmail.com",
    isAlive: false,
}


// Example of Intersection Types
// Mixing multiple types into one
type cardNumber = {
    cardNumber: string;
}

type cardDate = {
    cardDate: string;
}

type cardDetails = cardNumber & cardDate & {}


myUser.email = "man of god is here";
// myUser._id = "4321"; // Error: Cannot assign to '_id' because it is a read-only property.