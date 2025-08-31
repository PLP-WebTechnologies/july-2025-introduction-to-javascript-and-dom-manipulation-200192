// This is my first JavaScript code!

// Variables
let greeting = "Hello, World";
let myName = "Sonia";
let firstLine = "This is my first line of code in JavaScript";

// Print console
console.log(greeting);
console.log(myName);
console.log(firstLine);

// Conditionals
if (myName === "Sonia")
    {
        console.log("Nice to meet you, Sonia!");
    } 
    else {
        console.log("Who are you?");
    }

    // Functions
    function showGreeting() {
        document.getElementById("heading").innerText = greeting; // DOM interaction 1
        document.getElementById("message").innerText = "My name is " + myName; // DOM interaction 2
        document.getElementById("extra").innerText = firstLine; // DOM interaction 3
    }

    // Second Function
    function addExclamation(text) {
        return text + "!!!";
    }