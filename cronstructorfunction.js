function Person(name, age) {
  this.age = age;
  this.name = name;
}
function car(model, make) {
  //cronstructor function is created

  this.make = make;
  this.model = model;
}
let mycar = new car("toyota", "camiry"); //object created using new keyword
//console.log(mycar);
//encapsulation
class Bankacount {
  #balance = 0;

  deposite(amount) {
    this.#balance += amount;
    return this.#balance;
  }
  getbalance(deposite) {
    return `$ ${this.#balance}`;
  }
}
let account = new Bankacount();
//console.log(account.getbalance());
//abstraction

class cofeemachine {
  start() {
    return `starting machine...`;
  }
  brewing() {
    return `brewing cofee`;
  }
  presssbtn() {
    this.start();
    this.brewing();
  }
}
let my = new cofeemachine();
// console.log(my.start());
// console.log(my.brewing());
// console.log(my.presssbtn());

//polymophism
