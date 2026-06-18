const city = document.getElementById('city');
const button = document.getElementById('button');
const result = document.getElementById('result');

// Safely handle missing config (e.g., if config.js is not loaded or missing)
if (typeof config === 'undefined') {
    window.config = {
        API_KEY: ''
    };
}

button.addEventListener('click', () => {
    const cityName = city.value.trim();
    const key = config.API_KEY;

    if (!key || key === 'YOUR_OPENWEATHERMAP_API_KEY_HERE') {
        result.innerHTML = `<p class="text-danger">API key is missing. Please configure your API key.</p>`;
        return;
    }

    if (!cityName) {
        result.innerHTML = `<p>Please enter a city name.</p>`;
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${key}&units=metric`;

    fetch(url)
        .then(response => response.json())
        .then(data => showWeather(data))
        .catch(error => console.log('Fetch error:', error));
});

function showWeather(data) {
    if (data.cod !== 200) {
        result.innerHTML = `<p>${data.message}</p>`;
        return;
    }

    const cityName = data.name;
    const temperature = data.main.temp;
    const description = data.weather[0].description;
    const iconCode = data.weather[0].icon;
const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;


    result.innerHTML = `
        <h2>${cityName}</h2>
        <img src="${iconUrl}" alt="${description}">
        <p>Temperature: ${temperature} °C</p>
        <p>Condition: ${description}</p>
        
    `;
}
