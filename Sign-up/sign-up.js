const firstname = document.getElementById("firstname");
const lastname = document.getElementById("lastname");
const dob = document.getElementById("dob");
const gender = document.getElementById("gender");
const email = document.getElementById("email");
const passwd = document.getElementById("passwd");
const confirm_passwd = document.getElementById("confirm-passwd");
const form = document.getElementById("form");



form.addEventListener("submit", e => {
    document.getElementById("fn-error").innerText = "";
    document.getElementById("ln-error").innerText = "";
    document.getElementById("date-error").innerText = "";
    document.getElementById("email-error").innerText = "";
    document.getElementById("passwd-error").innerText = "";
    document.getElementById("passwd2-error").innerText = "";

    let hasError = false;

    if (firstname.value.trim() === "") {
        document.getElementById("fn-error").innerText = "First Name required";
        firstname.style.borderColor = "red";
        hasError = true;
    } else {
        firstname.style.borderColor = "green";
    }

    if (lastname.value.trim() === "") {
        document.getElementById("ln-error").innerText = "Last Name required";
        lastname.style.borderColor = "red";
        hasError = true;
    } else {
        lastname.style.borderColor = "green";
    }

    if (dob.value.trim() === "") {
        document.getElementById("date-error").innerText = "Date of birth required";
        dob.style.borderColor = "red";
        hasError = true;
    } else {
        dob.style.borderColor = "green";
    }

    // if (!gender) {
    //     document.getElementById("gender-error").innerText = "*Select your Gender";
    //     hasError = true;
    // }

    if (email.value.trim() === "") {
        document.getElementById("email-error").innerText = "Email required";
        email.style.borderColor = "red";
        hasError = true;
    } else {
        email.style.borderColor = "green";
    }

    if (passwd.value.length < 8) {
        document.getElementById("passwd-error").innerText = "Password must be at least 8 characters long!";
        passwd.style.borderColor = "red";
        hasError = true;        
    }else if (passwd.value.length > 20) {
        document.getElementById("passwd-error").innerText = "Password too long!";
        passwd.style.borderColor = "red";
        hasError = true;
    } else if (passwd.value === "password") {
        document.getElementById("passwd-error").innerText = "Password cannot be 'password'";
        document.getElementById("passwd").style.borderColor = "red";
        hasError = true;
    } else if (passwd.value.includes(" ")) {
        document.getElementById("passwd-error").innerText = "Password cannot contain spaces";
        document.getElementById("passwd").style.borderColor = "red";
        hasError = true;
    } else {
        document.getElementById("passwd").style.borderColor = "green";
    }

    if (confirm_passwd.value !== passwd.value || confirm_passwd.value === "") {
        document.getElementById("passwd2-error").innerText = "Passwords don't match!";
        confirm_passwd.style.borderColor = "red";
        hasError = true;
    } else {
        document.getElementById("passwd").style.borderColor = "green";
        document.getElementById("confirm-passwd").style.borderColor = "green";
    }

    if (hasError) {
        e.preventDefault();
    } else {
        alert("Form Submission Successful");
        form.reset();
    }
});




























// function validateForm() {
//     document.querySelectorAll("span").forEach(span => span.innerText = "Hello");
//     let hasError = false;

//     if (firstname.value.trim() === "") {
//         document.getElementById("fn-error").innerText = "First Name required";
//     }

// }

