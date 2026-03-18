const form = document.getElementById("registrationForm");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const middleNameInput = document.getElementById("middleName");
const noMiddleNameCheckbox = document.getElementById("noMiddleName");

const nameRegex = /^[A-Za-z\s]+$/;
const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

noMiddleNameCheckbox.addEventListener('change', function() {
    if (this.checked) {
        middleNameInput.value = "";
        middleNameInput.disabled = true;
        showError(middleNameInput, ""); 
    } else {
        middleNameInput.disabled = false;
    }
});

['firstName', 'middleName', 'lastName'].forEach(id => {
    document.getElementById(id).addEventListener('input', function() {
        if (this.disabled) return;
        this.value = this.value.replace(/[^A-Za-z\s]/g, ''); 
        this.value = this.value.replace(/\b\w/g, char => char.toUpperCase()); 
    });
});

password.addEventListener('input', function() {
    let score = 0;
    const val = this.value;
    if (val.length >= 8) score++;
    if (/[A-Z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[@$!%*?&]/.test(val)) score++;
    
    const meter = document.querySelector("#strength-meter div");
    const colors = ['#ff4d4d', '#ffa64d', '#ffdb4d', '#52be80'];
    meter.style.width = (score * 25) + "%";
    meter.style.backgroundColor = colors[score - 1] || '#eee';
});

document.querySelectorAll(".eye-btn").forEach(btn => {
    btn.addEventListener("click", function() {
        const target = document.getElementById(this.getAttribute("data-target"));
        const isPass = target.type === "password";
        target.type = isPass ? "text" : "password";
        this.textContent = isPass ? "Hide" : "Show";
    });
});

form.addEventListener("submit", function(e) {
    e.preventDefault();
    if (!confirm("Are you sure you want to register?")) return;

    let isValid = true;
    document.querySelectorAll(".error").forEach(err => err.textContent = "");

    const fn = document.getElementById("firstName");
    const ln = document.getElementById("lastName");
    const crs = document.getElementById("course");
    const gndr = document.getElementsByName("gender");
    const tms = document.getElementById("terms");

    if (!nameRegex.test(fn.value)) { showError(fn, "Name required (letters only)"); isValid = false; }
    if (!noMiddleNameCheckbox.checked && middleNameInput.value && !nameRegex.test(middleNameInput.value)) {
        showError(middleNameInput, "Letters only"); isValid = false;
    }
    if (!nameRegex.test(ln.value)) { showError(ln, "Name required (letters only)"); isValid = false; }
    if (crs.value === "") { showError(crs, "Please select a course"); isValid = false; }
    if (!passwordRegex.test(password.value)) {
        showError(password, "Need 8+ chars, Upper, Num, Special Symbol"); isValid = false;
    }
    if (confirmPassword.value !== password.value) {
        showError(confirmPassword, "Passwords do not match"); isValid = false;
    }
    if (![...gndr].some(g => g.checked)) {
        const group = gndr[0].closest(".form-group");
        group.querySelector(".error").textContent = "Select gender"; isValid = false;
    }
    if (!tms.checked) {
        const group = tms.closest(".form-group");
        group.querySelector(".error").textContent = "Accept terms to continue"; isValid = false;
    }

    if (isValid) {
        alert("Registration Successful!");
        form.reset();
        document.querySelector("#strength-meter div").style.width = "0";
        middleNameInput.disabled = false;
    }
});

function showError(input, msg) {
    const group = input.closest(".form-group");
    if (group) group.querySelector(".error").textContent = msg;
}