document.addEventListener("DOMContentLoaded", function () {
    console.log("Manage Users Script Loaded!");

    const userTable = document.getElementById("userTable");
    const addUserForm = document.getElementById("addUserForm");

    // Function to add event listeners to buttons
    function addUserEventListeners(userRow) {
        const editBtn = userRow.querySelector(".edit-btn");
        const deleteBtn = userRow.querySelector(".delete-btn");

        editBtn.addEventListener("click", function () {
            const newName = prompt("Edit user name:", userRow.children[1].textContent);
            if (newName) {
                userRow.children[1].textContent = newName;
            }
        });

        deleteBtn.addEventListener("click", function () {
            if (confirm("Are you sure you want to delete this user?")) {
                userRow.remove();
            }
        });
    }

    // Add user form submission
    addUserForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const userName = document.getElementById("userName").value;
        const userEmail = document.getElementById("userEmail").value;
        const userRole = document.getElementById("userRole").value;

        if (userName.trim() !== "" && userEmail.trim() !== "" && userRole.trim() !== "") {
            const userId = Date.now();
            const newRow = document.createElement("tr");
            newRow.innerHTML = `
                <td>${userId}</td>
                <td>${userName}</td>
                <td>${userEmail}</td>
                <td>${userRole}</td>
                <td>
                    <button class="edit-btn">Edit</button>
                    <button class="delete-btn">Delete</button>
                </td>
            `;
            userTable.appendChild(newRow);
            addUserEventListeners(newRow);
            addUserForm.reset();
        }
    });

    // Add event listeners to existing rows
    document.querySelectorAll("#userTable tr").forEach(addUserEventListeners);
});
