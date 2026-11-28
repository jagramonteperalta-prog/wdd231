const members = document.querySelector("#members");
const gridButton = document.querySelector("#grid-view");
const listButton = document.querySelector("#list-view");
const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");
const spotlightContainer = document.querySelector("#spotlight-container");

if (gridButton && listButton && members) {
    gridButton.addEventListener("click", () => {
        members.classList.remove("list");
        members.classList.add("grid");
    });

    listButton.addEventListener("click", () => {
        members.classList.remove("grid");
        members.classList.add("list");
    });
}

if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
        navigation.classList.toggle("open");

        const isOpen = navigation.classList.contains("open");
        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });
}

async function getMembers() {
    const response = await fetch("data/members.json");
    const data = await response.json();

    if (members) {
        displayMembers(data);
    }

    if (spotlightContainer) {
        displaySpotlights(data);
    }
}

if (members || spotlightContainer) {
    getMembers();
}

function displayMembers(data) {
    data.forEach(member => {
        const card = document.createElement("article");
        card.classList.add("member-card");

        const name = document.createElement("h2");
        name.textContent = member.name;
        card.appendChild(name);

        const image = document.createElement("img");
        image.src = member.image;
        image.alt = `${member.name} logo`;
        image.loading = "lazy";
        card.appendChild(image);

        const address = document.createElement("p");
        address.textContent = member.address;
        card.appendChild(address);

        const phone = document.createElement("p");
        phone.textContent = member.phone;
        card.appendChild(phone);

        const membership = document.createElement("p");
        membership.textContent = `Membership: ${member.membership}`;
        card.appendChild(membership);

        const website = document.createElement("a");
        website.href = member.website;
        website.textContent = "Visit Website";
        website.target = "_blank";
        website.rel = "noopener";
        card.appendChild(website);

        members.appendChild(card);
    });
}

function displaySpotlights(data) {
    const eligibleMembers = data.filter(member =>
        member.membership === "Gold" || member.membership === "Silver"
    );

    const shuffled = eligibleMembers.sort(() => 0.5 - Math.random());
    const spotlights = shuffled.slice(0, 3);

    spotlights.forEach(member => {
        const card = document.createElement("article");
        card.classList.add("member-card");

        const name = document.createElement("h3");
        name.textContent = member.name;
        card.appendChild(name);

        const image = document.createElement("img");
        image.src = member.image;
        image.alt = `${member.name} logo`;
        card.appendChild(image);

        const address = document.createElement("p");
        address.textContent = member.address;
        card.appendChild(address);

        const phone = document.createElement("p");
        phone.textContent = member.phone;
        card.appendChild(phone);

        const membership = document.createElement("p");
        membership.textContent = `Membership: ${member.membership}`;
        card.appendChild(membership);

        const website = document.createElement("a");
        website.href = member.website;
        website.textContent = "Visit Website";
        website.target = "_blank";
        website.rel = "noopener";
        card.appendChild(website);

        spotlightContainer.appendChild(card);
    });
}

const currentYear = document.querySelector("#current-year");
const lastModified = document.querySelector("#last-modified");

if (currentYear && lastModified) {
    currentYear.textContent = new Date().getFullYear();
    lastModified.textContent = document.lastModified;
}

const timestap = document.querySelector("#timestamp");

if (timestap) {
    timestap.value = new Date().toISOString();
}

const npButton = document.querySelector("#np-button");
const npModal = document.querySelector("#np-modal");

if (npButton && npModal) {
    npButton.addEventListener("click", () => {
        npModal.showModal();
    });
}

const closeNpModal = document.querySelector("#close-np-modal");

if (closeNpModal && npModal) {
    closeNpModal.addEventListener("click", () => {
        npModal.close();
    });
}


const bronzeButton = document.querySelector("#bronze-button");
const bronzeModal = document.querySelector("#bronze-modal");

if (bronzeButton && bronzeModal) {
    bronzeButton.addEventListener("click", () => {
        bronzeModal.showModal();
    });
}


const closeBronzeModal = document.querySelector("#close-bronze-modal");

if (closeBronzeModal && bronzeModal) {
    closeBronzeModal.addEventListener("click", () => {
        bronzeModal.close();
    });
}


const silverButton = document.querySelector("#silver-button");
const silverModal = document.querySelector("#silver-modal");

if (silverButton && silverModal) {
    silverButton.addEventListener("click", () => {
        silverModal.showModal();
    });
}

const closeSilverModal = document.querySelector("#close-silver-modal");

if (closeSilverModal && silverModal) {
    closeSilverModal.addEventListener("click", () => {
        silverModal.close();
    });
}


const goldButton = document.querySelector("#gold-button");
const goldModal = document.querySelector("#gold-modal");

if (goldButton && goldModal) {
    goldButton.addEventListener("click", () => {
        goldModal.showModal();
    });
}

const closeGoldModal = document.querySelector("#close-gold-modal");

if (closeGoldModal && goldModal) {
    closeGoldModal.addEventListener("click", () => {
        goldModal.close();
    });
}

const firstNameElement = document.querySelector("#application-information");

if (firstNameElement) {
    const params = new URLSearchParams(window.location.search);

    const firstName = params.get("firstName");
    document.querySelector("#first-name").textContent = firstName;

    const lastName = params.get("lastName");
    document.querySelector("#last-name").textContent = lastName;

    const organizationTitle = params.get("organizationTitle");
    document.querySelector("#organization-title").textContent = organizationTitle;

    const email = params.get("email");
    document.querySelector("#email").textContent = email;

    const phone = params.get("phone");
    document.querySelector("#phone").textContent = phone;

    const organizationName = params.get("organizationName");
    document.querySelector("#organization-name").textContent = organizationName;

    const membershipLevel = params.get("membershipLevel");
    document.querySelector("#membership-level").textContent = membershipLevel;

    const organizationDescription = params.get("organizationDescription");
    document.querySelector("#organization-description").textContent = organizationDescription;
}

