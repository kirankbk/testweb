/*==========================================
 DHANDAI ENTERPRISES
 Employee Attendance System
 login.js
==========================================*/

document.addEventListener("DOMContentLoaded", function () {

    // Check if login form exists
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
		debugger

        // Load Remember Me
        const savedUsername = localStorage.getItem("rememberUsername");

        if (savedUsername) {
            document.getElementById("username").value = savedUsername;
        }

        // Show / Hide Password
        const togglePassword = document.getElementById("togglePassword");
        const password = document.getElementById("password");

        togglePassword.addEventListener("click", function () {

            if (password.type === "password") {
                password.type = "text";
                togglePassword.innerHTML = '<i class="fa-solid fa-eye-slash"></i>';
            } else {
                password.type = "password";
                togglePassword.innerHTML = '<i class="fa-solid fa-eye"></i>';
            }

        });

        // Login
        loginForm.addEventListener("submit", function (e) {

            e.preventDefault();

            const username = document.getElementById("username").value.trim();
            const passwordValue = document.getElementById("password").value.trim();

            // Default Login
            const adminUser = "admin";
            const adminPassword = "admin123";

            if (username === adminUser && passwordValue === adminPassword) {

                localStorage.setItem("isLoggedIn", "true");
                localStorage.setItem("loginUser", username);

                // Remember Me
                const remember = document.querySelector("input[type='checkbox']");

                if (remember.checked) {
                    localStorage.setItem("rememberUsername", username);
                } else {
                    localStorage.removeItem("rememberUsername");
                }

                alert("✅ Login Successful");

                window.location.href = "dashboard.html";

            } else {

                alert("❌ Invalid Username or Password");

            }

        });

    }

});


/*==========================================
 CHECK LOGIN
==========================================*/

function checkLogin() {

    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn !== "true") {

        alert("Please Login First");

        window.location.href = "index.html";

    }

}


/*==========================================
 LOGOUT
==========================================*/

function logout() {

    if (confirm("Are you sure you want to Logout?")) {

        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("loginUser");

        window.location.href = "index.html";

    }

}


/*==========================================
 SHOW LOGGED IN USER
==========================================*/

function showUser() {

    const user = localStorage.getItem("loginUser");

    const usernameElement = document.getElementById("loggedUser");

    if (usernameElement) {

        usernameElement.innerHTML = "👋 Welcome, " + user;

    }

}