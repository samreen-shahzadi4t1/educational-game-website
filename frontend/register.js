document.getElementById("registerForm").addEventListener("submit", function (e) {
    e.preventDefault();
    
    let username = document.getElementById("regUsername").value.trim();
    let password = document.getElementById("regPassword").value.trim();

    // Retrieve existing users from localStorage
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if user already exists
    let existingUser = users.find(user => user.username === username);
    if (existingUser) {
        document.getElementById("regErrorMessage").innerText = "Username already exists!";
        return;
    }

    // Add new user
    let newUser = { username, password };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    // Redirect to login page
    alert("Registration successful! Redirecting to login page.");
    window.location.href = "login.html";
});

// Toggle Password Visibility
document.getElementById("toggleRegPassword").addEventListener("click", function() {
    let pwdField = document.getElementById("regPassword");
    if (pwdField.type === "password") {
        pwdField.type = "text";
    } else {
        pwdField.type = "password";
    }
});
