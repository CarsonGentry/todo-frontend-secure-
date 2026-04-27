whenDocumentIsReady(doAllTheThings);

function getAuthHeaderWithBearerToken() {
    const token = localStorage.getItem("token");
    let authHeader = '';
    if (token) {
        console.log("Token found in local storage: " + token);
        authHeader = 'Bearer ' + token;
    } else {
        console.log("no token found :(");
    }
    return authHeader;
}

function setPageHeaderDiv() {
    const authDiv = document.getElementById("auth-div");
    if (authDiv) {
        setUserInfoInDiv(authDiv);
    } else {
        console.log("auth div does not exist");
    }
}

function whenDocumentIsReady(callback) {
    if (document.readyState === 'loading' || document.readyState === 'interactive') {
        document.addEventListener('DOMContentLoaded', callback);
    } else {
        callback();
    }
}

function doAllTheThings() {
    console.log('Doing the things');
    setPageHeaderDiv();
}

function setUserInfoInDiv(authDiv) {


    //get user info and populate div

    const xhttp = new XMLHttpRequest();
    xhttp.open("GET", "/todoapi/users");
    xhttp.onreadystatechange = function () {
        if (this.readyState === 4) {
            if (this.status === 200) { //success

                const responseJSON = JSON.parse(this.responseText);
                const currentUser = responseJSON.user;

                console.log('User gotten success');

                let userString = "Hello, "
                    + currentUser.firstName
                    + ' ' + currentUser.lastName
                    + " (" + currentUser.username + ")";

                let logoutButton = '<button onclick="logout()">Logout</button>';
                authDiv.innerHTML = userString +  '&nbsp;' + logoutButton;

            } else { //error
                authDiv.innerHTML = "Not Logged In :(";
                window.location.href('todo-login.html');

            }
        }
    };
    xhttp.send();
}

function logout() {
    localStorage.removeItem('token');
    window.location.href = "todo-login.html";
}