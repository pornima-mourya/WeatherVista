
function displayWeather(data) {

    const result = document.getElementById("weatherResult");

    result.innerHTML = `

        <div class="weather-card">

            <h2>${data.name}, ${data.sys.country}</h2>

            <h1>${Math.round(data.main.temp)}°C</h1>

            <p>${data.weather[0].description}</p>

            <div class="weather-details">

                <p>
                    Feels Like:
                    ${Math.round(data.main.feels_like)}°C
                </p>

                <p>
                    Humidity:
                    ${data.main.humidity}%
                </p>

                <p>
                    Wind Speed:
                    ${data.wind.speed.toFixed(1)} m/s
                </p>

            </div>

        </div>

    `;
}
