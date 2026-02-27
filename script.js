// LOGIN
function login() {
    const email = document.getElementById("loginEmail");
    const password = document.getElementById("loginPassword");

    clearLoginErrors();
    let valid = true;

    if (!validateEmail(email.value)) {
        document.getElementById("loginEmailError").textContent = "Enter valid email";
        valid = false;
    }

    if (password.value.trim() === "") {
        document.getElementById("loginPasswordError").textContent = "Password required";
        valid = false;
    }

    if (valid) {
        window.location.href = "dashboard.html";
    }
}

function clearLoginErrors() {
    document.getElementById("loginEmailError").textContent = "";
    document.getElementById("loginPasswordError").textContent = "";
}

// LOGOUT
function logout() {
    window.location.href = "login.html";
}

// SECTION SWITCH
function showSection(section) {
    document.getElementById("todoSection").style.display =
        section === "todo" ? "block" : "none";

    document.getElementById("contactSection").style.display =
        section === "contact" ? "block" : "none";
}

// TO-DO
function addTask() {
    const input = document.getElementById("taskInput");
    const list = document.getElementById("taskList");

    if (input.value.trim() === "") return;

    const li = document.createElement("li");
    li.textContent = input.value;

    li.addEventListener("click", () => {
        li.classList.toggle("completed");
    });

    const del = document.createElement("button");
    del.textContent = "X";
    del.onclick = (e) => {
        e.stopPropagation();
        li.remove();
    };

    li.appendChild(del);
    list.appendChild(li);
    input.value = "";
}

function clearTasks() {
    document.getElementById("taskList").innerHTML = "";
}

// CONTACT VALIDATION
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");

    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        clearContactErrors();
        let valid = true;

        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const message = document.getElementById("message");

        if (name.value.trim() === "") {
            document.getElementById("nameError").textContent = "Name required";
            valid = false;
        }

        if (!validateEmail(email.value)) {
            document.getElementById("emailError").textContent = "Valid email required";
            valid = false;
        }

        if (message.value.trim() === "") {
            document.getElementById("messageError").textContent = "Message required";
            valid = false;
        }

        if (valid) {
            alert("Message Sent!");
            form.reset();
        }
    });
});

function clearContactErrors() {
    document.querySelectorAll(".error").forEach(e => e.textContent = "");
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}