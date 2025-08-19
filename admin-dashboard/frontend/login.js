<!-- login.html -->
<form id="login-form" action="backend/login" method="POST">
    <input type="text" name="username" placeholder="Username" required>
    <input type="password" name="password" placeholder="Password" required>
    <button type="submit">Login</button>
</form>

<script>
document.querySelector('#login-form').addEventListener('submit', function(event) {
    event.preventDefault();  // Form ko default action se rokna (reload page ya submit request)
    
    // Form fields se data le lo
    let username = document.querySelector('input[name="username"]').value;
    let password = document.querySelector('input[name="password"]').value;
    
    // Agar username aur password theek hain
    if (username === "samreenshahzadi10su@gmail.com" && password === "$@mr33n341$$") {
        // Redirect to admin dashboard page
        if (user) {
            localStorage.setItem("currentUser", JSON.stringify(user));
            window.location.href = "dashboard.html"; // Redirect to dashboard page
          } else {
            document.getElementById("errorMessage").innerText = "Invalid username or password!";
          }
});
</script>
