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

const notablePlayers = [
    {
        playerName: "Magnus Carlsen",
        country: "Norway",
        yearOfBirth: 1990,
        peakRating: 2882,
        image: "images/carlsen.webp"
    },
    {
        playerName: "Garry Kasparov",
        country: "Russia",
        yearOfBirth: 1963,
        peakRating: 2851,
        image: "images/kasparov.webp"
    },
    {
        playerName: "Bobby Fischer",
        country: "United States",
        yearOfBirth: 1943,
        peakRating: 2785,
        image: "images/fischer.webp"
    },
    {
        playerName: "Anatoly Karpov",
        country: "Russia",
        yearOfBirth: 1951,
        peakRating: 2780,
        image: "images/karpov.webp"
    },
    {
        playerName: "Viswanathan Anand",
        country: "India",
        yearOfBirth: 1969,
        peakRating: 2817,
        image: "images/anand.webp"
    },
    {
        playerName: "Vladimir Kramnik",
        country: "Russia",
        yearOfBirth: 1975,
        peakRating: 2817,
        image: "images/kramnik.webp"
    },
    {
        playerName: "Fabiano Caruana",
        country: "United States",
        yearOfBirth: 1992,
        peakRating: 2844,
        image: "images/caruana.webp"
    },
    {
        playerName: "Levon Aronian",
        country: "Armenia",
        yearOfBirth: 1982,
        peakRating: 2830,
        image: "images/aronian.webp"
    },
    {
        playerName: "Veselin Topalov",
        country: "Bulgaria",
        yearOfBirth: 1975,
        peakRating: 2816,
        image: "images/topalov.webp"
    },
    {
        playerName: "Alexander Alekhine",
        country: "France",
        yearOfBirth: 1892,
        peakRating: 2806,
        image: "images/alekhine.webp"
    },
    {
        playerName: "José Raúl Capablanca",
        country: "Cuba",
        yearOfBirth: 1888,
        peakRating: 2760,
        image: "images/capablanca.webp"
    },
    {
        playerName: "Emanuel Lasker",
        country: "Germany",
        yearOfBirth: 1868,
        peakRating: 2776,
        image: "images/lasker.webp"
    },
    {
        playerName: "Mikhail Botvinnik",
        country: "Russia",
        yearOfBirth: 1911,
        peakRating: 2770,
        image: "images/botvinnik.webp"
    },
    {
        playerName: "Mikhail Tal",
        country: "Latvia",
        yearOfBirth: 1936,
        peakRating: 2705,
        image: "images/tal.webp"
    },
    {
        playerName: "Boris Spassky",
        country: "Russia",
        yearOfBirth: 1937,
        peakRating: 2690,
        image: "images/spassky.webp"
    },
    {
        playerName: "Paul Morphy",
        country: "United States",
        yearOfBirth: 1837,
        peakRating: 2755,
        image: "images/morphy.webp"
    },
    {
        playerName: "Wilhelm Steinitz",
        country: "Austria-Hungary",
        yearOfBirth: 1836,
        peakRating: 2735,
        image: "images/steinitz.webp"
    },
    {
        playerName: "Tigran Petrosian",
        country: "Armenia",
        yearOfBirth: 1929,
        peakRating: 2645,
        image: "images/petrosian.webp"
    },
    {
        playerName: "Judit Polgár",
        country: "Hungary",
        yearOfBirth: 1976,
        peakRating: 2735,
        image: "images/polgar.webp"
    },
    {
        playerName: "Vassily Smyslov",
        country: "Russia",
        yearOfBirth: 1921,
        peakRating: 2620,
        image: "images/smyslov.webp"
    }
];

const playersContainer = document.querySelector(".notable-players");

displayChessPlayers(notablePlayers);

const allFilter = document.querySelector(".all");
const pioneersFilter = document.querySelector(".pioneers");
const modernFilter = document.querySelector(".modern");
const highestRatingFilter = document.querySelector(".highest-rating");

allFilter.addEventListener("click", () => {
    displayChessPlayers(notablePlayers);
});

pioneersFilter.addEventListener("click", () => {
    let pioneers = notablePlayers.filter(player => parseInt(player.yearOfBirth) <= 1970);
    displayChessPlayers(pioneers);
});

modernFilter.addEventListener("click", () => {
    let modern = notablePlayers.filter(player => parseInt(player.yearOfBirth) >= 1980);
    displayChessPlayers(modern);
});

highestRatingFilter.addEventListener("click", () => {
    let highestRating = notablePlayers.filter(player => parseInt(player.peakRating) >= 2800);
    displayChessPlayers(highestRating);
});

function displayChessPlayers(playersArray) {
    document.querySelector(".notable-players").innerHTML = "";
    playersArray.forEach((player) => {
        let playerCard = document.createElement("section");
        let title = document.createElement("h3");
        let location = document.createElement("p");
        let birthYear = document.createElement("p");
        let peakRating = document.createElement("p");
        let image = document.createElement("img");

        title.textContent = player.playerName;
        location.innerHTML = `<span class="data">Location:</span> ${player.country}`;
        birthYear.innerHTML = `<span class="data">Year of birth:</span> ${player.yearOfBirth}`;
        peakRating.innerHTML = `<span class="data">Peak Rating:</span> ${player.peakRating}`;
        image.setAttribute("src", player.image);
        image.setAttribute("alt", `Illustration from ${player.playerName} created using generative AI for non-commercial educational purposes.`);
        image.setAttribute("loading", "lazy");

        playerCard.appendChild(title);
        playerCard.appendChild(location);
        playerCard.appendChild(birthYear);
        playerCard.appendChild(peakRating);
        playerCard.appendChild(image);

        document.querySelector(".notable-players").appendChild(playerCard);
    });
};