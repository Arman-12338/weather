const city = document.getElementById('city');
const button = document.getElementById('button');
const result = document.getElementById('result');

button.addEventListener('click', () => {
    const cityName = city.value.trim();
    const key = config.API_KEY;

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
