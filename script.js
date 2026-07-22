// ===============================
// Welcome Message
// ===============================
window.onload = function () {
    alert("🌍 Welcome to TravelNest!\nEnjoy exploring our travel packages.");
};

// ===============================
// Navbar Active Effect
// ===============================
const menuItems = document.querySelectorAll("nav ul li");

menuItems.forEach(item => {
    item.addEventListener("click", function () {

        menuItems.forEach(li => {
            li.style.color = "black";
            li.style.fontWeight = "normal";
        });

        this.style.color = "blueviolet";
        this.style.fontWeight = "bold";
    });
});

// ===============================
// Book Now Button
// ===============================
const bookBtn = document.querySelector(".btn");

bookBtn.addEventListener("click", function () {
    alert("Thank you for choosing TravelNest!\nOur travel consultant will contact you soon.");
});

// ===============================
// Destination Cards
// ===============================
const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mouseenter", function () {
        this.style.transform = "scale(1.05)";
    });

    card.addEventListener("mouseleave", function () {
        this.style.transform = "scale(1)";
    });

});

// ===============================
// Contact Form Validation
// ===============================
const form = document.querySelector("form");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = form.querySelector("input[type='text']").value.trim();
    const email = form.querySelector("input[type='email']").value.trim();
    const message = form.querySelector("textarea").value.trim();

    if (name === "" || email === "" || message === "") {

        alert("Please fill all the fields.");

    } else {

        alert(
            "Thank you, " +
            name +
            "!\nYour message has been submitted successfully."
        );

        form.reset();
    }

});

// ===============================
// Social Icons
// ===============================
const icons = document.querySelectorAll(".social i");

icons.forEach(icon => {

    icon.addEventListener("click", function () {

        alert("Redirecting to our social media page...");

    });

});

// ===============================
// Scroll Animation
// ===============================
window.addEventListener("scroll", function () {

    const hero = document.querySelector(".hero");

    hero.style.backgroundPositionY = window.pageYOffset * 0.5 + "px";

});





document.querySelector("#f").addEventListener("click", function(e){
    e.preventDefault();
    document.getElementById("home").scrollIntoView({
        behavior: "smooth"
    });
});

document.querySelector("#b").addEventListener("click", function(e){
    e.preventDefault();
    document.getElementById("destinations").scrollIntoView({
        behavior: "smooth"
    });
});

document.querySelector("#c").addEventListener("click", function(e){
    e.preventDefault();
    document.getElementById("packages").scrollIntoView({
        behavior: "smooth"
    });
});

document.querySelector("#d").addEventListener("click", function(e){
    e.preventDefault();
    document.getElementById("about").scrollIntoView({
        behavior: "smooth"
    });
});

document.querySelector("#e").addEventListener("click", function(e){
    e.preventDefault();
    document.getElementById("contact").scrollIntoView({
        behavior: "smooth"
    });
});




// =========================
// Search Function
// =========================

const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");

searchBtn.addEventListener("click", searchWebsite);

searchInput.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        searchWebsite();
    }
});

function searchWebsite(){

    let value = searchInput.value.toLowerCase().trim();

    if(value === "home"){
        document.getElementById("home").scrollIntoView({
            behavior:"smooth"
        });
    }

    else if(value === "destination" || value === "destinations"){
        document.getElementById("destinations").scrollIntoView({
            behavior:"smooth"
        });
    }

    else if(value === "package" || value === "packages"){
        document.getElementById("packages").scrollIntoView({
            behavior:"smooth"
        });
    }

    else if(value === "about"){
        document.getElementById("about").scrollIntoView({
            behavior:"smooth"
        });
    }

    else if(value === "contact"){
        document.getElementById("contact").scrollIntoView({
            behavior:"smooth"
        });
    }

    else if(value === ""){
        alert("Please enter something to search.");
    }

    else{
        alert("No matching section found.");
    }

    searchInput.value="";
}