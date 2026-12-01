const cityInput = document.getElementById("cityInput");
const cities = document.getElementById("cities");
const message = document.getElementById("message");

const WEATHER_API = "https://api.open-meteo.com/v1/forecast";
const CITY_API = "https://geocoding-api.open-meteo.com/v1/search";



// Get city's coordinates
async function getCity(city) {
    const url = `${CITY_API}?name=${encodeURIComponent(city)}&count=1`;

    const response = await fetch(url, );
    const data = await response.json();

    if (!data.results) throw new Error("City not found");

    return data.results[0];
}

// Get weather
async function getWeather(lat, lon) {
    const url =
        `${WEATHER_API}?latitude=${lat}&longitude=${lon}` +
        `&current=temperature_2m,relative_humidity_2m,weather_code` +
        `&daily=temperature_2m_max,temperature_2m_min,weather_code` +
        `&forecast_days=7&timezone=auto`;

    const response = await fetch(url);
    return response.json();
}


// Weather code → emoji
function weatherIcon(code) {
    if (code === 0) return "☀️";
    if (code <= 3) return "🌤️";
    if (code <= 67) return "🌧️";
    if (code <= 77) return "❄️";
    if (code <= 99) return "⛈️";
    return "🌡️";
}


// Add city
async function addCity() {
    const name = cityInput.value.trim();

    if (!name) {
        message.textContent = "Enter a city name.";
        return;
    }

    try {
        message.textContent = "Loading...";

        // 1. Find city
        const city = await getCity(name);

        // 2. Get weather
        const weather = await getWeather(
            city.latitude,
            city.longitude
        );

        // 3. Create card
        const current = weather.current;

       const forecast = weather.daily.time.map((date, i) => {

    const day = new Date(date + "T00:00:00")
        .toLocaleDateString("en-US", {
            weekday: "short"
        });

    return `
        <div class="day">
            <b>${day}</b>

            <div>
                ${weatherIcon(weather.daily.weather_code[i])}
            </div>

            <div>
                ${Math.round(weather.daily.temperature_2m_max[i])}° /
                ${Math.round(weather.daily.temperature_2m_min[i])}°
            </div>
        </div>
    `;

}).join("");
        cities.innerHTML += `
            <div class="card">
                <button class="remove" onclick="this.parentElement.remove()">
                    X
                </button>

                <h2>${city.name}, ${city.country}</h2>

                <div class="current">
                    <div>
                        <div class="temp">
                            ${Math.round(current.temperature_2m)}°C
                        </div>
                        <p>${weatherIcon(current.weather_code)}</p>
                    </div>

                    <div>
                        <p>Humidity: ${current.relative_humidity_2m}%</p>
                    </div>
                </div>

                <div class="forecast">
                    ${forecast}
                </div>
            </div>
        `;

        cityInput.value = "";
        message.textContent = "";

    } catch (error) {
        message.textContent = error.message;
    }
}


// Buttons
document.getElementById("searchBtn").addEventListener("click", addCity);

document.getElementById("refreshBtn").addEventListener("click", () => {
    location.reload();
});

cityInput.addEventListener("keydown", e => {
    if (e.key === "Enter") addCity();
});
