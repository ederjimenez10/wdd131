const currentYear = document.querySelector("#current-year");

const today = new Date();
currentYear.innerHTML = `©️${today.getFullYear()}`;

const hamburgerButton = document.querySelector("#menu");
const navigation = document.querySelector(".navigation");

document.getElementById("lastModified").textContent = `Last Modified: ${document.lastModified}`;

hamburgerButton.addEventListener("click", () => {
    hamburgerButton.classList.toggle("open");
    navigation.classList.toggle("open");
});

const temples = [
    {
        templeName: "Aba Nigeria",
        location: "Aba, Nigeria",
        dedicated: "2005, August, 7",
        area: 11500,
        imageUrl:
            "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/aba-nigeria/400x250/aba-nigeria-temple-lds-273999-wallpaper.jpg"
    },
    {
        templeName: "Manti Utah",
        location: "Manti, Utah, United States",
        dedicated: "1888, May, 21",
        area: 74792,
        imageUrl:
            "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/manti-utah/400x250/manti-temple-768192-wallpaper.jpg"
    },
    {
        templeName: "Payson Utah",
        location: "Payson, Utah, United States",
        dedicated: "2015, June, 7",
        area: 96630,
        imageUrl:
            "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/payson-utah/400x225/payson-utah-temple-exterior-1416671-wallpaper.jpg"
    },
    {
        templeName: "Yigo Guam",
        location: "Yigo, Guam",
        dedicated: "2020, May, 2",
        area: 6861,
        imageUrl:
            "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/yigo-guam/400x250/yigo_guam_temple_2.jpg"
    },
    {
        templeName: "Washington D.C.",
        location: "Kensington, Maryland, United States",
        dedicated: "1974, November, 19",
        area: 156558,
        imageUrl:
            "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/washington-dc/400x250/washington_dc_temple-exterior-2.jpeg"
    },
    {
        templeName: "Lima Perú",
        location: "Lima, Perú",
        dedicated: "1986, January, 10",
        area: 9600,
        imageUrl:
            "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/lima-peru/400x250/lima-peru-temple-evening-1075606-wallpaper.jpg"
    },
    {
        templeName: "Mexico City Mexico",
        location: "Mexico City, Mexico",
        dedicated: "1983, December, 2",
        area: 116642,
        imageUrl:
            "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/mexico-city-mexico/400x250/mexico-city-temple-exterior-1518361-wallpaper.jpg"
    },
    {
        templeName: "Caracas Venezuela",
        location: "Caracas, Venezuela",
        dedicated: "2000, August, 20",
        area: "15332",
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/caracas-venezuela/400x225/caracas_venezuela_temple_detail_1691066_2400x1200.jpg"
    },
    {
        templeName: "Monterrey Mexico",
        location: "Monterrey, Mexico",
        dedicated: "2002, April, 28",
        area: "16498",
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/monterrey-mexico/400x400/monterrey-mexico-temple-lds-126690-wallpaper.jpg"
    },
    {
        templeName: "Jordan River Utah",
        location: "South Jordan, Utah, United States",
        dedicated: "1981, November, 16",
        area: "148236",
        imageUrl: "https://www.churchofjesuschrist.org/imgs/87cb982259d1103385e7d2a0e07f41a0954eb4f8/full/500%2C/0/default"
    }
];

displayTempleCards(temples);

const homeAnchor = document.querySelector(".active")
const oldTemplesAnchor = document.querySelector(".old");
const newTemplesAnchor = document.querySelector(".new");
const largeTemplesAnchor = document.querySelector(".large");
const smallTemplesAnchor = document.querySelector(".small");

oldTemplesAnchor.addEventListener("click", () => {
    // homeAnchor.classList.toggle(".active");
    // oldTemples.classList.toggle(".active");
    let oldTemples = temples.filter(temple => temple.dedicated.includes("18"));
    displayTempleCards(oldTemples);
});

newTemplesAnchor.addEventListener("click", () => {
    let newTemples = temples.filter(temple => temple.dedicated.includes("20"));
    displayTempleCards(newTemples);
});

largeTemplesAnchor.addEventListener("click", () => {
    let largeTemples = temples.filter(temple => parseInt(temple.area) > 90000);
    displayTempleCards(largeTemples);
});

smallTemplesAnchor.addEventListener("click", () => {
    let smallTemples = temples.filter(temple => parseInt(temple.area) < 10000);
    displayTempleCards(smallTemples);
});

homeAnchor.addEventListener("click", () => {
    displayTempleCards(temples);
});



function displayTempleCards(filteredTemples) {
    document.querySelector(".grid-container").innerHTML = "";
    filteredTemples.forEach((temple) => {
        let templeCard = document.createElement("section");
        let title = document.createElement("h2");
        let location = document.createElement("p");
        let dedicated = document.createElement("p");
        let area = document.createElement("p");
        let image = document.createElement("img");

        title.textContent = temple.templeName;
        location.innerHTML = `<span class="data">Location:</span> ${temple.location}`;
        dedicated.innerHTML = `<span class="data">Dedicated:</span> ${temple.dedicated}`;
        area.innerHTML = `<span class="data">Area:</span> ${temple.area} sq ft`;
        image.setAttribute("src", temple.imageUrl);
        image.setAttribute("alt", `${temple.templeName} Temple`);
        image.setAttribute("loading", "lazy");

        templeCard.appendChild(title);
        templeCard.appendChild(location);
        templeCard.appendChild(dedicated);
        templeCard.appendChild(area);
        templeCard.appendChild(image);

        document.querySelector(".grid-container").appendChild(templeCard);
    });
};