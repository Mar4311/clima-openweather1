const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

if (!API_KEY) {
    alert("⚠️ Falta la API Key. Crea el archivo .env con VITE_OPENWEATHER_API_KEY=tu_clave");
}

const cardsContainer = document.getElementById('cardsContainer');
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const errorMsg = document.getElementById('errorMsg');

// Buscar con botón y con tecla Enter
searchBtn.addEventListener('click', () => searchCity());
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchCity();
});

function searchCity() {
    const city = cityInput.value.trim();
    if (!city) {
        errorMsg.textContent = "Por favor ingresa una ciudad";
        return;
    }
    errorMsg.textContent = "";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=es`;

    fetch(url)
        .then(res => res.json())
        .then(data => {
            if (data.cod !== 200) {
                errorMsg.textContent = "Ciudad no encontrada";
                return;
            }
            createWeatherCard(data);
            cityInput.value = "";
        })
        .catch(() => {
            errorMsg.textContent = "Error de conexión con la API";
        });
}

function createWeatherCard(data) {
    const cardHTML = `
        <div class="col-12 col-md-6 col-lg-4">
            <div class="weather-card p-4 position-relative h-100">
                <button class="close-btn" onclick="this.closest('.col-12').remove()">×</button>
                
                <div class="text-center">
                    <h3 class="fw-bold">${data.name}, ${data.sys.country}</h3>
                    <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png" 
                         class="icon-weather mb-3" alt="${data.weather[0].description}" width="120">
                    <div class="temp">${Math.round(data.main.temp)}°C</div>
                    <p class="lead mb-1">${data.weather[0].description}</p>
                    <small class="text-cyan">
                        <i class="fas fa-wind"></i> ${data.wind.speed} m/s • 
                        <i class="fas fa-tint"></i> ${data.main.humidity}%
                    </small>
                </div>
            </div>
        </div>
    `;

    cardsContainer.innerHTML += cardHTML;
}

// Bonus: Cargar Santo Domingo al iniciar (por tu ubicación)
window.addEventListener('load', () => {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=Santo Domingo&appid=${API_KEY}&units=metric&lang=es`;
    fetch(url)
        .then(res => res.json())
        .then(data => {
            if (data.cod === 200) createWeatherCard(data);
        })
        .catch(() => {});
});