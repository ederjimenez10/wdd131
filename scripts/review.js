const currentYear = document.querySelector("#current-year");

const today = new Date();
currentYear.innerHTML = `©️${today.getFullYear()}`;

const hamburgerButton = document.querySelector("#menu");
const navigation = document.querySelector(".navigation");

document.getElementById("lastModified").textContent = `Last Modified: ${document.lastModified}`;


const displayReviews = document.querySelector(".counter");

let reviewsSent = Number(window.localStorage.getItem("reviewsSent")) || 0;

if (reviewsSent !== 0) {
    displayReviews.textContent = reviewsSent;
} else {
    displayReviews.textContent = `This is your first review! 🙌🏽 Your opinion is greatly valued.`;
};

reviewsSent++;

localStorage.setItem("reviewsSent", reviewsSent);