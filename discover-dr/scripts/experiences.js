const experienceList = document.querySelector("#experience-list");
const categoryFilter = document.querySelector("#category-filter");

async function getExperiences() {
    const response = await fetch("data/experiences.json");
    const experiences = await response.json();
    console.log(experiences);

    experienceList.innerHTML = "";

    displayExperiences(experiences);

    categoryFilter.addEventListener("change", () => {
        const selectedCategory = categoryFilter.value;

        const filteredExperiences = selectedCategory === "All"
            ? experiences
            : experiences.filter((experience) =>
                experience.category === selectedCategory
            );

        displayExperiences(filteredExperiences);
    });
}

function displayExperiences(experiences) {
    experienceList.innerHTML = "";

    experiences.forEach((experience) => {
        const card = document.createElement("article");
        card.classList.add("experience-card");

        const image = document.createElement("img");
        image.src = experience.image;
        image.alt = experience.name;

        const info = document.createElement("div");
        info.classList.add("experience-info");

        const title = document.createElement("h3");
        title.textContent = experience.name;

        const location = document.createElement("p");
        location.textContent = experience.location;

        const description = document.createElement("p");
        description.textContent = experience.description;

        info.appendChild(title);
        info.appendChild(location);
        info.appendChild(description);

        card.appendChild(image);
        card.appendChild(info);
        experienceList.appendChild(card);
    });
}

getExperiences();

