document.addEventListener("DOMContentLoaded", function () {
    const button = document.getElementById("submit");
    const input = document.getElementById("input");
    const todoList = document.querySelector(".todo-list");

    if (button && input && todoList) {
        button.addEventListener("click", function (e) {
            e.preventDefault(); // Stop page refresh

            const task = input.value.trim();
            if (task) {
                const item = document.createElement("li");
                item.textContent = task;
                item.classList.add("task");
                item.setAttribute("draggable", "true");

                // Add drag events
                item.addEventListener("dragstart", () => {
                    item.classList.add("is-dragging");
                });

                item.addEventListener("dragend", () => {
                    item.classList.remove("is-dragging");
                });

                todoList.appendChild(item);
                input.value = "";
            }
        });
    }
});
