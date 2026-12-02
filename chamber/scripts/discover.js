import discoverItems from "../data/discover.mjs";

const discoverContainer = document.querySelector(".discover-grid");

discoverItems.forEach((item) => {
    const card = document.createElement("article");

    card.classList.add("discover-card");

    card.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <h2>${item.name}</h2>
        <address>${item.address}</address>
        <p>${item.description}</p>
        <a href="${item.link}" target="_blank" rel="noopener">Learn More</a>
    `;

    discoverContainer.appendChild(card);
});

const visitMessage = document.querySelector("#visit-message");
const lastVisit = localStorage.getItem("discoverVisit");
const currentVisit = Date.now();

if (lastVisit) {
    const daysSinceVisit = Math.floor(
        (currentVisit - Number(lastVisit)) / (1000 * 60 * 60 * 24)
    );

    visitMessage.textContent =
        `Welcome back! You last visited ${daysSinceVisit} day(s) ago`;
} else {
    visitMessage.textContent =
        "Welcome! Let us help you discover the Dominican Republic"
}
localStorage.setItem("discoverVisit", currentVisit);