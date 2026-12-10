// Footer Last Modified Date
const currentYear = document.querySelector("#current-year");

const today = new Date();
currentYear.innerHTML = `©️${today.getFullYear()}`;

document.getElementById("lastModified").textContent = `Last Modified: ${document.lastModified}`;


// Mobile device hamburguer button navigation
// const hamburgerButton = document.querySelector("#menu");
// const navigation = document.querySelector(".navigation");

const notablePlayers = [
    {
        playerName: "Magnus Carlsen",
        country: "Norway",
        yearOfBirth: 1990,
        peakRating: 2882
    },
    {
        playerName: "Garry Kasparov",
        country: "Russia",
        yearOfBirth: 1963,
        peakRating: 2851
    },
    {
        playerName: "Bobby Fischer",
        country: "United States",
        yearOfBirth: 1943,
        peakRating: 2785
    },
    {
        playerName: "Anatoly Karpov",
        country: "Russia",
        yearOfBirth: 1951,
        peakRating: 2780
    },
    {
        playerName: "Viswanathan Anand",
        country: "India",
        yearOfBirth: 1969,
        peakRating: 2817
    },
    {
        playerName: "Vladimir Kramnik",
        country: "Russia",
        yearOfBirth: 1975,
        peakRating: 2817
    },
    {
        playerName: "Fabiano Caruana",
        country: "United States",
        yearOfBirth: 1992,
        peakRating: 2844
    },
    {
        playerName: "Levon Aronian",
        country: "Armenia",
        yearOfBirth: 1982,
        peakRating: 2830
    },
    {
        playerName: "Veselin Topalov",
        country: "Bulgaria",
        yearOfBirth: 1975,
        peakRating: 2816
    },
    {
        playerName: "Alexander Alekhine",
        country: "France",
        yearOfBirth: 1892,
        peakRating: 2806
    },
    {
        playerName: "José Raúl Capablanca",
        country: "Cuba",
        yearOfBirth: 1888,
        peakRating: 2760
    },
    {
        playerName: "Emanuel Lasker",
        country: "Germany",
        yearOfBirth: 1868,
        peakRating: 2776
    },
    {
        playerName: "Mikhail Botvinnik",
        country: "Russia",
        yearOfBirth: 1911,
        peakRating: 2770
    },
    {
        playerName: "Mikhail Tal",
        country: "Latvia",
        yearOfBirth: 1936,
        peakRating: 2705
    },
    {
        playerName: "Boris Spassky",
        country: "Russia",
        yearOfBirth: 1937,
        peakRating: 2690
    },
    {
        playerName: "Paul Morphy",
        country: "United States",
        yearOfBirth: 1837,
        peakRating: 2755
    },
    {
        playerName: "Wilhelm Steinitz",
        country: "Austria-Hungary",
        yearOfBirth: 1836,
        peakRating: 2735
    },
    {
        playerName: "Tigran Petrosian",
        country: "Armenia",
        yearOfBirth: 1929,
        peakRating: 2645
    },
    {
        playerName: "Judit Polgár",
        country: "Hungary",
        yearOfBirth: 1976,
        peakRating: 2735
    },
    {
        playerName: "Vassily Smyslov",
        country: "Russia",
        yearOfBirth: 1921,
        peakRating: 2620
    }
];   

const playersContainer = document.querySelector(".notable-players");

