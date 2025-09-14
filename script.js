const apiKey = "c5faf5c1e997c70bf16160b8cf738f40"; // Replace with your OpenWeather API key
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("city");
const cityNameEl = document.getElementById("cityName");
const tempEl = document.getElementById("temp");
const feelsEl = document.getElementById("feels");
const conditionEl = document.getElementById("condition");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");

// Fetch weather for default city on page load
window.onload = () => {
  getWeather("New York");
};

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) {
    getWeather(city);
  } else {
    alert("Please enter a city name");
  }
});

async function getWeather(city) {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("City not found");
    const data = await res.json();

    cityNameEl.textContent = `${data.name}, ${data.sys.country}`;
    tempEl.textContent = `🌡 Temperature: ${data.main.temp}°C`;
    feelsEl.textContent = `🤔 Feels like: ${data.main.feels_like}°C`;
    conditionEl.textContent = `☁️ Condition: ${data.weather[0].description}`;
    humidityEl.textContent = `💧 Humidity: ${data.main.humidity}%`;
    windEl.textContent = `💨 Wind Speed: ${data.wind.speed} m/s`;

  } catch (error) {
    cityNameEl.textContent = "Error fetching data";
    tempEl.textContent = "";
    feelsEl.textContent = "";
    conditionEl.textContent = "";
    humidityEl.textContent = "";
    windEl.textContent = "";
  }
}

