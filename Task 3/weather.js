async function getWeather() {
    const city = document.getElementById("citySelect").value;
    const apiKey = "230e7a6d9fed772241917a0b62237a90"; // Your API key
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const res = await fetch(url);
        const data = await res.json();

        document.getElementById("weatherResult").innerHTML = `
            <h3>${data.name}</h3>
            <p>Temperature: ${data.main.temp}°C</p>
            <p>Weather: ${data.weather[0].description}</p>
            <p>Humidity: ${data.main.humidity}%</p>
        `;
    } catch (err) {
        document.getElementById("weatherResult").innerHTML = `<p>Error fetching weather data.</p>`;
    }
}
