const form = document.getElementById("adminLoginForm");
const errorMsg = document.getElementById("errorMsg");

// Hardcoded credentials
const ADMIN_USER = "admin";
const ADMIN_PASS = "powerfit123";

form.addEventListener("submit", function(e){
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if(username === ADMIN_USER && password === ADMIN_PASS){
        localStorage.setItem("adminLoggedIn", "true");
        window.location.href = "admin.html";
    } else {
        errorMsg.textContent = "Invalid username or password!";
    }
});
