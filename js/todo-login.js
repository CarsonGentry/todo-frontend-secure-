function loginUser() {
    const usernameInput = document.getElementById("username");
    const passwordInput = document.getElementById("password");
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    if (!username) {
        displayError('Username is Required');
        usernameInput.focus();
        return;
    }
    if (!password) {
        displayError('password is Required');
        passwordInput.focus();
        return;
    }

    try {
        var xhttp = new XMLHttpRequest();

        xhttp.open("POST", "/todoapi/users/login", true);

        xhttp.setRequestHeader(
            'Authorization', 
            'Basic ' + btoa(username + ':' + password)
        );

        xhttp.onreadystatechange = function () {
            if (this.readyState === 4 && this.status === 200) { //success

                const token = JSON.parse(this.responseText).token;
                localStorage.setItem('token', token);
                console.log('User logged in success');
                window.location.href = "todo-list.html";

            } else if (xhttp.readyState === 4) { //error
                const responseJson = JSON.parse(this.responseText);

                const errorMessage = ''
                    + this.status
                    + " - " + this.statusText
                    + ": " + responseJson.message

                displayError(errorMessage);
                console.log(errorMessage);
            }
        }

        xhttp.send();
    }

    catch (error) {
        console.error('Error during login', error);
        displayError('An error occured, try again.');
    }
}
function displayError(message) {
    const errorMessageElement = document.getElementById('page-error-message');
    errorMessageElement.textContent = message;
    errorMessageElement.style.display = 'block';
}
