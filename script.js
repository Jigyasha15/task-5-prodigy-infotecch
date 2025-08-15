// Replace with your OpenWeatherMap API key
const API_KEY = 'YOUR_API_KEY';
const API_BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';
const CITY = 'Hathras,IN';

// DOM Elements
const temperatureElement = document.getElementById('temperature');
const feelsLikeElement = document.getElementById('feels-like');
const weatherDescriptionElement = document.getElementById('weather-description');
const humidityElement = document.getElementById('humidity');
const windSpeedElement = document.getElementById('wind-speed');
const weatherIconElement = document.getElementById('weather-icon');
const locationTimeElement = document.getElementById('location-time');
const refreshButton = document.getElementById('refresh-btn');

// Initialize the app
function initializeApp() {
    getWeather();
    // Refresh weather every 30 minutes
    setInterval(getWeather, 30 * 60 * 1000);
}

// Event Listeners
refreshButton.addEventListener('click', () => {
    refreshButton.disabled = true;
    refreshButton.textContent = 'Refreshing...';
    getWeather().finally(() => {
        refreshButton.disabled = false;
        refreshButton.textContent = 'Refresh Weather';
    });
});

// Get Weather Data
async function getWeather() {
    try {
        if (API_KEY === 'YOUR_API_KEY') {
            throw new Error('Please add your OpenWeatherMap API key in the script.js file');
        }

        const response = await fetch(
            `${API_BASE_URL}?q=${CITY}&appid=${API_KEY}&units=metric`
        );
        const data = await response.json();

        if (response.ok) {
            updateWeatherDisplay(data);
        } else {
            throw new Error(data.message);
        }
    } catch (error) {
        alert(error.message || 'Error fetching weather data');
        console.error(error);
    }
}

// Update Weather Display
function updateWeatherDisplay(data) {
    // Update temperature
    temperatureElement.textContent = `${Math.round(data.main.temp)}°C`;
    feelsLikeElement.textContent = `Feels like: ${Math.round(data.main.feels_like)}°C`;

    // Update weather description
    weatherDescriptionElement.textContent = data.weather[0].description
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

    // Update weather icon
    weatherIconElement.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    // Update additional details
    humidityElement.textContent = `${data.main.humidity}%`;
    windSpeedElement.textContent = `${Math.round(data.wind.speed * 3.6)} km/h`; // Convert m/s to km/h

    // Update location and time
    const date = new Date();
    locationTimeElement.textContent = `Last updated: ${date.toLocaleTimeString()}`;
}

// Initialize the app when the page loads
initializeApp();
