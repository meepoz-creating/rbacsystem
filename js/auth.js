const usersDB = [
    { username: "admin", password: "admin123", role: "admin", name: "System Admin" },
    { username: "mod",   password: "mod123",   role: "moderator", name: "Content Moderator" },
    { username: "user",  password: "user123",  role: "user", name: "Standard User" }
];

const rolePaths = {
    admin: "dashboard/admin.html",
    moderator: "dashboard/moderator.html",
    user: "dashboard/user.html"
};

function getActiveUser() {
    try {
        const q = new URLSearchParams(window.location.search).get("s");
        const raw = q || sessionStorage.getItem("activeUser");
        return raw ? JSON.parse(raw) : null;
    } catch (e) {
        return null;
    }
}

const loginForm = document.getElementById("login-form");
if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value;
        const errorMsg = document.getElementById("error-msg");

        const account = usersDB.find(
            u => u.username === username && u.password === password
        );

        if (!account) {
            errorMsg.textContent = "Invalid username or password.";
            return;
        }

        const user = { username: account.username, name: account.name, role: account.role };
        const raw = JSON.stringify(user);
        try { sessionStorage.setItem("activeUser", raw); } catch (err) {}

        window.location.href = rolePaths[account.role] + "?s=" + encodeURIComponent(raw);
    });
}

function protectRoute(requiredRole) {
    const activeUser = getActiveUser();

    if (!activeUser) {
        window.location.href = "../index.html";
        return;
    }

    if (activeUser.role !== requiredRole) {
        window.location.href = activeUser.role + ".html?s=" + encodeURIComponent(JSON.stringify(activeUser));
        return;
    }

    const userDisplay = document.getElementById("user-display");
    if (userDisplay) {
        userDisplay.textContent = activeUser.name;
    }
}

function logout() {
    try { sessionStorage.removeItem("activeUser"); } catch (e) {}
    window.location.href = "../index.html";
}
