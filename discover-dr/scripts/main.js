const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");

menuButton.addEventListener("click", () => {
    navigation.classList.toggle("open");

    menuButton.setAttribute(
        "aria-label",
        navigation.classList.contains("open") ? "Close Navigation" : "Open Navigation"
    );
});

const currentYear = document.querySelector("#current-year");

currentYear.textContent = new Date().getFullYear();