let genriccar = { tyre: 4 };
let tesla = { driver: "ai" };
Object.setPrototypeOf(tesla, genriccar);
console.log(`tesla`, Object.getPrototypeOf(tesla));
no;
