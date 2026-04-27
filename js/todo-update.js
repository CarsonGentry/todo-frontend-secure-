var id;
let listID = urlParam("listID");
let encodedListName = urlParam("listName");
let listName = decodeURI(encodedListName);

const ITEM_STATE_IN_PROGRESS = "in-progress";
const ITEM_STATE_COMPLETE = "complete";
const ITEM_STATE_CANCLED = "canceled";

function urlParam(name) {
    var results = new RegExp("[\?&]" + name + "=([^&#]*)").exec(
        window.location.href
    );
    if (results == null) {
        return null;
    } else {
        return results[1] || 0;
    }
}

function updateList() {
    let listName = document.getElementById("listName").value;

    let jsonData = JSON.stringify(
        {
            "name": listName
        }
    );

    console.log("Update pressed");

    var xmlhttp = new XMLHttpRequest();
    xmlhttp.onreadystatechange = function () {
        if (xmlhttp.readyState === 4 && xmlhttp.status === 200) {
            console.log("Success");
            window.location.href = "todo-list.html";
        } else if (xmlhttp.readyState === 4) {
            console.log("error " + this.statusText);
            console.log("incoming text: " + this.responseText);
        };

    }
    xmlhttp.open("PUT", "/todoapi/lists/" + listID, true);
    xmlhttp.setRequestHeader("Content-Type", "application/json");
    xmlhttp.setRequestHeader("Authorization", getAuthHeaderWithBearerToken());

    xmlhttp.send(jsonData);
}
function deleteList(listID) {

    //alert("Delete list with ID : " + id);

    var xmlhttp = new XMLHttpRequest();
    xmlhttp.onreadystatechange = function () {
        if (xmlhttp.readyState === 4 && xmlhttp.status === 200) {
            console.log("Delete success ");

            window.location.href = "todo-list.html";

        } else if (xmlhttp.readyState === 4) {
            console.log("Delete error " + this.statusText);
            console.log("incoming Text " + this.responseText);
        }
    };
    xmlhttp.open("DELETE", "/todoapi/lists/" + listID, true);
    xmlhttp.setRequestHeader("Authorization", getAuthHeaderWithBearerToken());
    xmlhttp.send();

}
function goToLists() {
    window.location.href = "todo-list.html";
}

function displayListItemTable() {
    console.log("DisplayListItems()");
    let xmlhttp = new XMLHttpRequest();

    xmlhttp.onreadystatechange = function () {
        if (xmlhttp.readyState === 4 && xmlhttp.status === 200) {


            let responseJSON = JSON.parse(this.responseText);
            createListItemTableWithItems(responseJSON.items);

        } else if (xmlhttp.readyState === 4) {
            console.log("readystate: " + xmlhttp.readyState);
            console.log("status" + xmlhttp.status);
        }



    }
    xmlhttp.open("GET", "/todoapi/lists/" + listID + "/items/", true);
    xmlhttp.setRequestHeader("Authorization", getAuthHeaderWithBearerToken());

    xmlhttp.send();
}
function createListItemTableWithItems(listItems) {

    //create html for table header
    let tableHTML =
        "<table class=center>"
        + "<tr>"
        + "<th>Complete</th>"
        + "<th>Name</th>"
        + "<th>Description</th>"
        + "<th>Status</th>"
        + "<th>Actions</th>"
        + "</tr>";


    let isChecked = '';

    //table data
    for (i = 0; i < listItems.length; i++) {


        //ternary assignment
        isChecked = (listItems[i].state === ITEM_STATE_COMPLETE) ? 'checked' : '';

        tableHTML += '<tr>'

            + "<td>" + "<input type='checkbox' name='itemCheckbox' onclick='updateItemStateAtIndex(" + i + ")'" + isChecked + "></td>"
            + "<td> <input type= 'text' name='itemName' value='" + listItems[i].name + "'></td>"
            + "<td> <input type= 'text' name='itemDesc' value='" + listItems[i].description + "'></td>"
            + "<td> <input type= 'text' name='itemStat' onblur='updateItemStateTEXTAtIndex(" + i + ")' value='" + listItems[i].state + "'></td>"
            + "<td>"
            + "<button onclick= saveListItemAtIndex(" + i + ")>Save</button>"
            + "<button onclick= deleteListItemAtIndex(" + i + ")>Delete</button>"
            + "<input type='hidden' name='itemId' value='" + listItems[i].id + "'>"
            + "</td>"
            + '</tr>';
    }
    tableHTML += '<tr>'
        + "<td>" + "<input type='checkbox' name='itemCheckbox' onclick='updateItemStateAtIndex(" + i + ")'></td>"
        + "<td> <input type= 'text' name='itemName' value=''></td>"
        + "<td> <input type= 'text' name='itemDesc' value=''></td>"
        + "<td> <input type= 'text' name='itemStat' onblur='updateItemStateTEXTAtIndex(" + i + ")' value=''></td>"
        + "<td>"
        + "<button onclick= addListItemAtIndex(" + i + ")>Add</button>"
        + "</td>"
        + '</tr>';
    tableHTML += "</table>";
    document.getElementById("div-todo-item-table").innerHTML = tableHTML;

}

function updateItemStateAtIndex(itemIndex) {
    let itemIDInputs = document.querySelectorAll('input[name="itemId"]');
    let itemCheckBoxInputs = document.querySelectorAll('input[name="itemCheckbox"]');

    let itemId = itemIDInputs[itemIndex].value;
    let itemStat = (itemCheckBoxInputs[itemIndex].checked)
        ? ITEM_STATE_COMPLETE : ITEM_STATE_IN_PROGRESS;





    let JSONdataString = JSON.stringify({
        "state": itemStat
    });
    xmlhttp = new XMLHttpRequest();

    xmlhttp.onreadystatechange = function () {
        if (xmlhttp.readyState === 4 && xmlhttp.status === 200) {
            console.log("updated state success")

            let itemStateInputs = document.querySelectorAll('input[name="itemStat"]');
            itemStateInputs[itemIndex].value = itemStat;


        } else if (xmlhttp.readyState === 4) {
            console.log("readystate: " + xmlhttp.readyState);
            console.log("status" + xmlhttp.status);
        }

    }
    xmlhttp.open('PUT', '/todoapi/lists/' + listID + '/items/' + itemId, true);
    xmlhttp.setRequestHeader("Content-Type", "application/json");
    xmlhttp.setRequestHeader("Authorization", getAuthHeaderWithBearerToken());

    xmlhttp.send(JSONdataString);
}

function updateItemStateTEXTAtIndex(itemIndex) {

    let itemIDInputs = document.querySelectorAll('input[name="itemId"]');
    let itemStateInputs = document.querySelectorAll('input[name="itemStat"]');
    let userInputItemState = itemStateInputs[itemIndex].value;

    switch (userInputItemState) {
        case ITEM_STATE_CANCLED:
        case ITEM_STATE_COMPLETE:
        case ITEM_STATE_IN_PROGRESS:
            break;
        default:

            document.getElementById('page-message').innerHTML = "INVALID ITEM STATE";

            itemStateInputs[itemIndex].focus();
            itemStateInputs[itemIndex].select();

            //itemStateInputs[itemIndex].value = '';
            return;
    }
    //let itemId = itemIDInputs[itemIndex].value;

    let itemCheckboxInputs = document.querySelectorAll('input[name="itemCheckbox"]');
    itemCheckboxInputs[itemIndex].checked = (userInputItemState === ITEM_STATE_COMPLETE);

}
document.onreadystatechange = function () {
    if (document.readyState === "complete") {
        //alert("readystatechange");
        document.getElementById("listName").value = listName;

        displayListItemTable();
    }
};

function saveListItemAtIndex(itemIndex) {
    //alert("Save List Item ID = " + itemIndex);

    let itemIDInputs = document.querySelectorAll('input[name="itemId"]');
    let itemNameInputs = document.querySelectorAll('input[name="itemName"]');
    let itemDescriptionInputs = document.querySelectorAll('input[name="itemDesc"]');
    let itemStateInputs = document.querySelectorAll('input[name="itemStat"]');

    let itemId = itemIDInputs[itemIndex].value;
    let itemName = itemNameInputs[itemIndex].value;
    let itemDesc = itemDescriptionInputs[itemIndex].value;
    let itemStat = itemStateInputs[itemIndex].value;

    let JSONdataString = JSON.stringify({
        "name": itemName,
        "description": itemDesc,
        "state": itemStat
    })
    xmlhttp = new XMLHttpRequest();
    if (xmlhttp.readyState === 4 && xmlhttp.status === 200) {


        let responseJSON = JSON.parse(this.responseText);
        createListItemTableWithItems(responseJSON.items);

    } else if (xmlhttp.readyState === 4) {
        console.log("readystate: " + xmlhttp.readyState);
        console.log("status" + xmlhttp.status);
    }


    xmlhttp.open('PUT', '/todoapi/lists/' + listID + '/items/' + itemId, true);
    xmlhttp.setRequestHeader("Content-Type", "application/json");
    xmlhttp.setRequestHeader("Authorization", getAuthHeaderWithBearerToken());

    xmlhttp.send(JSONdataString);

}

function addListItemAtIndex(itemIndex) {

    //alert("Save List Item ID = " + itemIndex);

    let itemNameInputs = document.querySelectorAll('input[name="itemName"]');
    let itemDescriptionInputs = document.querySelectorAll('input[name="itemDesc"]');
    let itemStateInputs = document.querySelectorAll('input[name="itemStat"]');

    let itemName = itemNameInputs[itemIndex].value;
    let itemDesc = itemDescriptionInputs[itemIndex].value;
    let itemStat = itemStateInputs[itemIndex].value;

    if (itemStat.trim() === '') {
        itemStat = ITEM_STATE_IN_PROGRESS;
    }
    let JSONdataString = JSON.stringify({
        "name": itemName,
        "description": itemDesc,
        "state": itemStat
    })
    xmlhttp = new XMLHttpRequest();
    xmlhttp.onreadystatechange = function () {
        if (xmlhttp.readyState === 4 && xmlhttp.status === 201) {


            console.log("added successfully");
            displayListItemTable();

        } else if (xmlhttp.readyState === 4) {
            console.log("error - readystate: " + xmlhttp.readyState);
            console.log("error - status" + xmlhttp.status);
        }
    }

    xmlhttp.open('POST', '/todoapi/lists/' + listID + '/items/', true);
    xmlhttp.setRequestHeader("Content-Type", "application/json");
    xmlhttp.setRequestHeader("Authorization", getAuthHeaderWithBearerToken());

    xmlhttp.send(JSONdataString);


}

function deleteListItemAtIndex(itemIndex) {
    //alert("Delete List Item ID = " + itemIndex);

    let itemIdInputs = document.querySelectorAll('input[name="itemId"');

    let itemId = itemIdInputs[itemIndex].value;


    xmlhttp = new XMLHttpRequest();
    xmlhttp.onreadystatechange = function () {
        if (xmlhttp.readyState === 4 && xmlhttp.status === 200) {
            console.log("Delete success ");

            displayListItemTable();
        } else if (xmlhttp.readyState === 4) {
            console.log("Delete error " + this.statusText);
            console.log("incoming Text " + this.responseText);
        }
    };
    xmlhttp.open("DELETE", "/todoapi/lists/" + listID + '/items/' + itemId, true);
    xmlhttp.setRequestHeader("Authorization", getAuthHeaderWithBearerToken());
    xmlhttp.send();
}

function updateItemState(itemId, itemStat, listID) {

    JSONdataString = JSON.stringify({
        "state": itemStat
    })
    xmlhttp = new XMLHttpRequest();

    xmlhttp.onreadystatechange = function () {
        if (xmlhttp.readyState === 4 && xmlhttp.status === 200) {
            console.log("updated state success")

            let itemStateInputs = document.querySelectorAll('input[name="itemStat"]');
            itemStateInputs[itemIndex].value = itemStat;


        } else if (xmlhttp.readyState === 4) {
            console.log("readystate: " + xmlhttp.readyState);
            console.log("status" + xmlhttp.status);
        }

    }
    xmlhttp.open('PUT', '/todoapi/lists/' + listID + '/items/' + itemId, true);
    xmlhttp.setRequestHeader("Content-Type", "application/json");
    xmlhttp.setRequestHeader("Authorization", getAuthHeaderWithBearerToken());
    xmlhttp.send(JSONdataString);
}
