document.addEventListener("DOMContentLoaded", () => {
  let todolist = document.getElementById("todo-list");
  let inputtext = document.getElementById("todo-input");
  let addbtn = document.getElementById("add-task-btn");

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach((task) => rendortask(task));

  addbtn.addEventListener("click", () => {
    const tasktext = inputtext.value.trim();
    if (tasktext == "") return;
    let newtask = {
      id: Date.now(),
      text: tasktext,
      completed: false,
    };
    tasks.push(newtask);
    savetask();
    rendortask(newtask);
    console.log(tasks);
  });

  function rendortask(task) {
    let li = document.createElement("li");
    li.setAttribute("data-id", task.id);
    if (task.completed) li.classList.add("completed");
    li.innerHTML = `
    <span>${task.text}</span>
    <button>DELETE</buttton>`;
    li.addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON") return;
      task.completed = !task.completed;
      li.classList.toggle("completed");
      savetask();
    });
    li.querySelector("button").addEventListener("click", (e) => {
      e.stopPropagation();
      tasks = tasks.filter((t) => t.id !== task.id);
      li.remove();
      savetask();
    });
    todolist.appendChild(li);
  }

  function savetask() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }
});
