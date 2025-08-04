document.getElementById("changetext").addEventListener("click", function () {
  let para = document.getElementById("my-para");
  para.textContent = "paragrapgh is changed";
  console.log(this);
});

// ex-2
document.getElementById("highlight").addEventListener("click", function () {
  let hold = document.getElementById("citylist");
  hold.firstElementChild.classList.add("highlight");
  console.log(hold);
});

// ex-3
document.getElementById("changeorder").addEventListener("click", function () {
  let coffe = document.getElementById("coffetype");
  coffe.textContent = "expresso";
  coffe.style.backgroundColor = "brown";
});
//ex-4 insert new element
document.getElementById("addnewitem").addEventListener("click", function () {
  let hold = document.createElement("li");
  hold.textContent = "eggs";
  document.getElementById("shopinglist").appendChild(hold);
});
//example5-removeitem
document.getElementById("removeitem").addEventListener("click", function () {
  let bye = document.getElementById("shopinglist");
  bye.lastElementChild.remove();
});
// example-6
document.getElementById("tealist").addEventListener("click", function (event) {
  if (event.target && event.target.matches("#teaitem")) {
    alert("You selected:" + event.target.textContent);
  }
});
