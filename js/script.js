
async function searchWeather() {

    const cityInput = document.getElementById("cityInput");

    const city = cityInput.value.trim();

    const errorMessage =
        document.getElementById("errorMessage");

    const result =
        document.getElementById("weatherResult");

    if (city === "") {

        errorMessage.textContent =
            "Please enter a city name!";

        return;
    }

    errorMessage.textContent = "Loading weather...";

    try {

        const data = await getWeather(city);

        displayWeather(data);

        errorMessage.textContent = "";

    } catch (error) {

        errorMessage.textContent =
            "City not found. Please try again.";

        result.innerHTML = "";

    }
}

// Search button
document.getElementById("searchButton")
    .addEventListener("click", searchWeather);

// Search using Enter key
document.getElementById("cityInput")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            searchWeather();
        }

    });
