document.addEventListener("DOMContentLoaded", function () {
    console.log("Manage Games Script Loaded!");

    const addGameBtn = document.getElementById("addGameBtn");
    const gamesList = document.getElementById("gameList");

    if (addGameBtn && gamesList) {
        addGameBtn.addEventListener("click", function () {
            const gameName = prompt("Enter new game name:");
            if (gameName) {
                const gameId = Date.now();
                const gameRow = document.createElement("tr");
                gameRow.innerHTML = `
                    <td>${gameId}</td>
                    <td>${gameName}</td>
                    <td>
                        <button class="edit-btn">Edit</button>
                        <button class="delete-btn">Delete</button>
                    </td>
                `;
                gamesList.appendChild(gameRow);
                addGameEventListeners(gameRow);
            }
        });
    }

    function addGameEventListeners(gameRow) {
        const editBtn = gameRow.querySelector(".edit-btn");
        const deleteBtn = gameRow.querySelector(".delete-btn");

        editBtn.addEventListener("click", function () {
            const newName = prompt("Edit game name:", gameRow.children[1].textContent);
            if (newName) {
                gameRow.children[1].textContent = newName;
            }
        });

        deleteBtn.addEventListener("click", function () {
            if (confirm("Are you sure you want to delete this game?")) {
                gameRow.remove();
            }
        });
    }

    document.querySelectorAll("#gameList tr").forEach(addGameEventListeners);
});
