document.addEventListener("DOMContentLoaded", function () {
    loadPage('leaderboard'); // Page load hote hi leaderboard show ho
});

// Function to change content on sidebar click
function loadPage(page) {
    let content = document.getElementById("content");

    if (page === "dashboard") {
        content.innerHTML = "<h2>Dashboard</h2><p>Welcome to the Admin Dashboard!</p>";
    } else if (page === "leaderboard") {
        content.innerHTML = `
            <h2>Leaderboard</h2>
            <input type="text" id="search" placeholder="Search by name..." onkeyup="searchUser()">
            <table border="1">
                <thead>
                    <tr>
                        <th onclick="sortTable(0)">Rank</th>
                        <th onclick="sortTable(1)">Name</th>
                        <th onclick="sortTable(2)">Score</th>
                        <th onclick="sortTable(3)">Date</th>
                    </tr>
                </thead>
                <tbody id="leaderboard-body"></tbody>
            </table>
        `;
        loadLeaderboard();
    } else if (page === "games") {
        content.innerHTML = "<h2>Games</h2><p>Manage all educational games here.</p>";
    } else if (page === "users") {
        content.innerHTML = "<h2>Users</h2><p>Manage user accounts and details.</p>";
    } else if (page === "settings") {
        content.innerHTML = "<h2>Settings</h2><p>Configure system settings.</p>";
    }
}

// Function to load leaderboard data
function loadLeaderboard() {
    let leaderboardData = [
        { rank: 1, name: "Usman", score: 98, date: "2025-03-15" },
        { rank: 2, name: "Samreen ", score: 95, date: "2025-03-14" },
        { rank: 3, name: "sozeena", score: 89, date: "2025-03-13" }
    ];

    let leaderboardBody = document.getElementById("leaderboard-body");

    if (leaderboardBody) {
        leaderboardBody.innerHTML = "";
        leaderboardData.forEach((player) => {
            let row = document.createElement("tr");
            row.innerHTML = `
                <td>${player.rank}</td>
                <td>${player.name}</td>
                <td>${player.score}</td>
                <td>${player.date}</td>
            `;
            leaderboardBody.appendChild(row);
        });
    }
}
