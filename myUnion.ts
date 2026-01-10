// 

let score : number | string= 33;

type myUser = {
    name: string;
    id: number;
}

type Admin = {
    name : string;
    id : number;
}

    let ish : myUser  | Admin = {name : "ish" , id : 3345} ;

    ish = {name : "admin" , id : 1234} ;

function getDbId(id: number | string) {
    // making some API calls
    console.log(`DB id is : ${id}`);
}

function getDbIdd(id: number | string) {
    if (typeof id === "string") {
        id.toLowerCase();
    } else {
        console.log(`DB id is : ${id}`);
    }
}

// arrays
const data: number[] | string[] = [1, 2, 3];
const data2: string[] = ["1", "2", "3"];
const data3: (string | number)[] = [1, "2", 3, "4"];

let seatAllotment: "aisle" | "middle" | "window";

seatAllotment

// let pi : 3.14 = 3.14 ; // literal types
// let pi2 : 3.14 = 3.145; // error 