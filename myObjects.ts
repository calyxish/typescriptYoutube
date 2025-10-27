const User = {
    name: "Calyx Ish",
    email: "calyxish",
    isAlive: true,
};

function createUser({ name, isPaid }: { name: string; isPaid: boolean }) {}

createUser({ name: "Calyx Ish", isPaid: false });

function createCourse(): { name: string; price: number } {
    return { name: "ReactJS", price: 599 };
}

export {};
