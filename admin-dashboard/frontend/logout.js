document.getElementById("confirmLogout").addEventListener("click", function() {
    // Backend logout request
    fetch('/logout', {
        method: 'POST',
        credentials: 'include'
    }).then(response => {
        if (response.ok) {
            window.location.href = "../index.html"; // Redirect to login page
        }
    }).catch(error => console.error("Logout failed:", error));
});

document.getElementById("cancelLogout").addEventListener("click", function() {
    window.history.back(); // Go back to previous page
});
