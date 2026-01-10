type User = {
    name: string;
    email: string;
    isAlive: boolean;  
}

type Mystring = string; // Its technically a type alias

function createUser(user:User) {

}

createUser({ name: "Calyx Ish", email: "calyxish@gmail.com", isAlive: true });

function createCourse(): { name: string; price: number } {
    return { name: "ReactJS", price: 599 };
}   

export {};