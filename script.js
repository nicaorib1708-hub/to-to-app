const input = document.getElementById("taskInput");
const priority = document.getElementById("priority");
const button = document.getElementById("addBtn");
const list = document.getElementById("taskList");

button.addEventListener("click", () => {
  const text = input.value.trim();
  const prio = priority.value;

  if (text === "") return;

  const li = document.createElement("li");
  li.classList.add(prio);

  li.innerHTML = `
    <span>${text}</span>
    <button class="delete">X</button>
  `;

  li.addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  li.querySelector(".delete").addEventListener("click", (e) => {
    e.stopPropagation();
    li.remove();
  });

  list.appendChild(li);

  input.value = "";
  input.focus();
});