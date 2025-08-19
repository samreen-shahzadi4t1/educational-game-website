document.addEventListener("DOMContentLoaded", function () {
    const gameList = document.getElementById("gameList");
    const addGameForm = document.getElementById("addGameForm");
    const manageGamesSection = document.getElementById("manage-games-section");
    
    if (manageGamesSection) {
        manageGamesSection.style.display = "none";
    }
    
    function addGameEventListeners() {
        document.querySelectorAll(".delete-game").forEach(button => {
            button.addEventListener("click", function () {
                const row = this.closest("tr");
                if (row) {
                    row.remove();
                }
            });
        });
    }
    
    if (addGameForm) {
        addGameForm.addEventListener("submit", function (event) {
            event.preventDefault();
            const gameName = document.getElementById("gameName");
            const gameCategory = document.getElementById("gameCategory");
            
            if (gameName && gameCategory) {
                const gameNameValue = gameName.value.trim();
                const gameCategoryValue = gameCategory.value.trim();
                
                if (gameNameValue !== "" && gameCategoryValue !== "") {
                    const newRow = document.createElement("tr");
                    newRow.innerHTML = `
                        <td>${gameNameValue}</td>
                        <td>${gameCategoryValue}</td>
                        <td><button class="delete-game">Delete</button></td>
                    `;
                    if (gameList) {
                        gameList.appendChild(newRow);
                        addGameEventListeners();
                        addGameForm.reset();
                    }
                }
            }
        });
    }
    
    addGameEventListeners();
});
