function display() {
    console.log("thanks for reaching out!")
}
function validateForm() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    let valid = true;

    // clear old errors
    document.getElementById("nameError").innerText = "";
    document.getElementById("emailError").innerText = "";
    document.getElementById("messageError").innerText = "";

    if (name == "") {
        document.getElementById("nameError").innerText = "Name is required";
        valid = false;
    }

    if (email == "") {
        document.getElementById("emailError").innerText = "Email is required";
        valid = false;
    } else if (email.indexOf("@") == -1) {
        document.getElementById("emailError").innerText = "Enter valid email";
        valid = false;
    }

    if (message == "") {
        document.getElementById("messageError").innerText = "Message is required";
        valid = false;
    }

    return valid;
}
if (name == "") {
    document.getElementById("nameError").innerText = "Name is required";
    document.getElementById("name").className = "error";
    valid = false;
} else {
    document.getElementById("name").className = "success";
}