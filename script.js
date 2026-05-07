function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value;

    if (taskText === "") return;

    const li = document.createElement("li");
    li.textContent = taskText;

    // marcar como concluída
    li.addEventListener("click", function () {
        li.classList.toggle("completed");
    });

    // botão remover
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "X";
    removeBtn.classList.add("remove-btn");

    removeBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        li.remove();
    });

    li.appendChild(removeBtn);

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}