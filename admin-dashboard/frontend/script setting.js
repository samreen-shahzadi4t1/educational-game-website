document.addEventListener("DOMContentLoaded", function () {
    console.log("Settings Page Loaded!");

    // Save Profile Changes
    document.getElementById("save-profile").addEventListener("click", function () {
        alert("Profile updated successfully!");
    });

    // Change Password
    document.getElementById("change-password").addEventListener("click", function () {
        alert("Password changed successfully!");
    });

    // Save Notification Preferences
    document.getElementById("save-notifications").addEventListener("click", function () {
        alert("Notification settings updated!");
    });

    // Theme Customization
    document.getElementById("apply-theme").addEventListener("click", function () {
        let theme = document.getElementById("theme-select").value;
        if (theme === "dark") {
            document.body.style.backgroundColor = "#222";
            document.body.style.color = "white";
        } else {
            document.body.style.backgroundColor = "#f4f4f4";
            document.body.style.color = "black";
        }
    });
});
