
function addUser() {
    //alert("Add user Called");
    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const errorMessageElement = document.getElementById("page-error-message");

    if (!firstName) {
        errorMessageElement.textContent = "Firstname is required.";
        document.getElementById("firstName").focus();
        return;
    }
    if (!lastName) {
        errorMessageElement.textContent = "Lastname is required.";
        document.getElementById("lastName").focus();
        return;
    }
    if (!username) {
        errorMessageElement.textContent = "Username is required.";
        document.getElementById("username").focus();
        return;
    }
    if (!password) {
        errorMessageElement.textContent = "Password is required.";
        document.getElementById("password").focus();
        return;
    }
    //create user object to send to api
    const userData = {
        firstName: firstName,
        lastName: lastName,
        username: username,
        password: password
    };
    //XML request for add user
    const xhttp = new XMLHttpRequest();
    xhttp.open("POST", "/todoapi/users");

    xhttp.setRequestHeader("Content-Type", "application/json");
    xhttp.onreadystatechange = function () {
        if (this.readyState === 4) {
            if (this.status === 201) { //success

                const responseJSON = JSON.parse(this.responseText);
                const token = responseJSON.token;
                localStorage.setItem('token', token);
                console.log('User created and logged successfully');
                window.location.href = "todo-list.html";



            } else { //error
                const responseJSON = JSON.parse(this.responseText);
                const errorMessage = ''
                    + this.responseJSON.status
                    + ' - ' + this.statusText
                    + ': ' + responseJSON.message;
                console.log(errorMessage);
                errorMessageElement.textContent = errorMessage;
            }
        }
    };

    xhttp.send(JSON.stringify(userData));

}