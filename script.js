
// Welcome message
console.log("Welcome to Fresh & Tasty Juice Bar!");

// Explore menu button
const menuButton = document.querySelector("#home button");

menuButton.addEventListener("click", function() {
    document.querySelector("#menu").scrollIntoView({
        behavior: "smooth"
    });
});

// Welcome alert
window.addEventListener("load", function() {
    console.log("Fresh and tasty drinks are waiting for you!");
});
