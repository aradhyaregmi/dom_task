//create container
let elementContainerDiv = document.createElement("div");
elementContainerDiv.className = "container";
document.querySelector(".main").appendChild(elementContainerDiv);

// Create red box
let redBox = document.createElement("div");
redBox.className = "box";
redBox.id = "red";
redBox.appendChild(document.createTextNode("Red"));
document.querySelector(".container").appendChild(redBox);


// Create green box
let greenBox = document.createElement("div");
greenBox.className = "box";
greenBox.id = "green";
greenBox.appendChild(document.createTextNode("Green"));
document.querySelector(".container").appendChild(greenBox);


// Create yellow box
let yellowBox = document.createElement("div");
yellowBox.className = "box";
yellowBox.id = "yellow";
yellowBox.appendChild(document.createTextNode("Yellow"));
document.querySelector(".container").appendChild(yellowBox);


// Create blue box
let blueBox = document.createElement("div");
blueBox.className = "box";
blueBox.id = "blue";
blueBox.appendChild(document.createTextNode("Blue"));
document.querySelector(".container").appendChild(blueBox);





// Red box mouse events

redBox.addEventListener("mouseenter", function() {
    redBox.style.backgroundColor = "red";
});

redBox.addEventListener("mouseleave", function() {
    redBox.style.backgroundColor = "white";
});

// Green box mouse events

greenBox.addEventListener("mouseenter", function() {
    greenBox.style.backgroundColor = "green";
});

greenBox.addEventListener("mouseleave", function() {
    greenBox.style.backgroundColor = "white";
});


// Yellow box mouse events

yellowBox.addEventListener("mouseenter", function() {
    yellowBox.style.backgroundColor = "yellow";
});

yellowBox.addEventListener("mouseleave", function() {
    yellowBox.style.backgroundColor = "white";
});


// Blue box mouse events

blueBox.addEventListener("mouseenter", function() {
    blueBox.style.backgroundColor = "blue";
});

blueBox.addEventListener("mouseleave", function() {
    blueBox.style.backgroundColor = "white";
});






// Create login container

let loginContainer = document.createElement("div");
loginContainer.className = "loginContainer";
document.querySelector(".main").appendChild(loginContainer);

// Select login link
let loginLink = document.querySelector(".login");

// Add click event
loginLink.addEventListener("click", function() {
    loginContainer.style.display = "block";
});



// Create Username label

let usernameLabel = document.createElement("label");
usernameLabel.appendChild(document.createTextNode("Username"));

loginContainer.appendChild(usernameLabel);


// Create line break

loginContainer.appendChild(document.createElement("br"));


// Create Username input

let usernameInput = document.createElement("input");
usernameInput.type = "text";

loginContainer.appendChild(usernameInput);


loginContainer.appendChild(document.createElement("br"));


// Create Password label

let passwordLabel = document.createElement("label");
passwordLabel.appendChild(document.createTextNode("Password"));

loginContainer.appendChild(passwordLabel);


// Create line break

loginContainer.appendChild(document.createElement("br"));


// Create Password input

let passwordInput = document.createElement("input");
passwordInput.type = "password";

loginContainer.appendChild(passwordInput);


loginContainer.appendChild(document.createElement("br"));



// Create Login button

let loginButton = document.createElement("button");
loginButton.appendChild(document.createTextNode("Login"));
loginContainer.appendChild(loginButton);


// Create line break

loginContainer.appendChild(document.createElement("br"));
loginContainer.appendChild(document.createElement("br"));


// Create Close button

let closeButton = document.createElement("button");
closeButton.appendChild(document.createTextNode("Close"));
loginContainer.appendChild(closeButton);


// Close popup when clicked

closeButton.addEventListener("click", function() {
    loginContainer.style.display = "none";
});