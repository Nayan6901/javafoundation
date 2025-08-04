// let teaname = ["blacktea", "greentea", "oolongtea"];
// let firsttea = teaname[0];
// console.log(firsttea);
// let sum = 0;
// let i = 1;
// while (i <= 5) {
//   sum = sum + i;
//   i++;
// }
// console.log(sum);

// let i = 5;
// let contdown = 0;
// let arr = [];
// while (i >= 1) {
//   arr.push(i);

//   i--;
// }
// console.log(arr);
let teacollection = [];
let tea;

do {
  tea = prompt(`enter a tea names(enter "stop" to stop)`);
  if (tea != "stop") {
    teacollection.push(tea);
  }
  teacollection.push(tea);
} while (tea != "stop");
