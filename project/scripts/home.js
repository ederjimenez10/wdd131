// Footer Last Modified Date
const currentYear = document.querySelector("#current-year");

const today = new Date();
currentYear.innerHTML = `©️${today.getFullYear()}`;

document.getElementById("lastModified").textContent = `Last Modified: ${document.lastModified}`;


// Mobile device hamburguer button navigation
const hamburgerButton = document.querySelector("#menu");
const navigation = document.querySelector(".navigation");

hamburgerButton.addEventListener("click", () => {
    hamburgerButton.classList.toggle("open");
    navigation.classList.toggle("open");
});