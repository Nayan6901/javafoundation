document.addEventListener("DOMContentLoaded", () => {
  const todoinput = document.getElementById("todo-input");
  const todolist = document.getElementById("todo-list");
  const todobtn = document.getElementById("add-task-btn");

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach((task) => rendortask(task));
  todobtn.addEventListener("click", () => {
    const Tasktext = todoinput.value.trim();
    if (Tasktext == "") return;
    const newtask = {
      id: Date.now(),
      text: Tasktext,
      completed: false,
    };
    tasks.push(newtask);
    savetasks();
    rendortask(newtask);
    console.log(tasks);
    todoinput.value = ""; // clear input
  });
  function rendortask(task) {
    const li = document.createElement("li");
    li.setAttribute("data-id", task.id);
    if (task.completed) li.classList.add("completed");
    li.innerHTML = `
    <span>${task.text}</span>
    <button>Delete</button>`;
    li.addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON") return;
      task.completed = !task.completed;
      li.classList.toggle("completed");
      savetasks();
    });
    li.querySelector("button").addEventListener("click", (e) => {
      e.stopPropagation();
      tasks = tasks.filter((t) => t.id !== task.id);
      li.remove();
      savetasks();
    });

    todolist.appendChild(li);
  }

  function savetasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }
});
