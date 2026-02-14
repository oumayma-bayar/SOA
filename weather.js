const API_KEY = "1aa3b3a2a30479c44d2b14e77bed9a07";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

function getWeatherData(city, callback) {
  const url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric&lang=fr`;

  fetch(url)
    .then((res) => res.json())
    .then((weatherData) => callback(null, weatherData))
  .catch((error) => callback(error, null));
}

function displayWeather(city) {
  getWeatherData(city, (error, weatherData) => {


    console.log("Ville :", weatherData.name);
    console.log("Description :", weatherData.weather[0].description);
    console.log("Température :", weatherData.main.temp + " °C");
    console.log("Humidité :", weatherData.main.humidity + " %");
  });
}


displayWeather("Sousse");
