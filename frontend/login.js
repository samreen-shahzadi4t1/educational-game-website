document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();
  let username = document.getElementById("username").value.trim();
  let password = document.getElementById("password").value.trim();
  
  // Retrieve users from localStorage (if any)
  let users = JSON.parse(localStorage.getItem("users")) || [];
  
  // Find user with matching credentials
  let user = users.find(u => u.username === username && u.password === password);
  
  if (user) {
    localStorage.setItem("currentUser", JSON.stringify(user));
    window.location.href = "welcome.html"; // Redirect to welcome page
  } else {
    document.getElementById("errorMessage").innerText = "Invalid username or password!";
  }
});

// Toggle password visibility using the eye icon
document.getElementById("togglePassword").addEventListener("click", function() {
  let pwdField = document.getElementById("password");
  pwdField.type = pwdField.type === "password" ? "text" : "password";
});

// Forget Password event
document.getElementById("forgetPassword").addEventListener("click", function(e) {
  e.preventDefault();
  alert("Password recovery is not implemented. Please contact support.");
});
