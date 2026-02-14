const axios = require("axios");

const API_KEY = "1aa3b3a2a30479c44d2b14e77bed9a07";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

function getWeatherData(city, callback) {
  const url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric&lang=fr`;

  axios.get(url)
    .then(response => {
      callback(null, response.data);
    })
    .catch(error => {
      callback(error, null);
    });
}

function displayWeather(city) {
  getWeatherData(city, (error, weatherData) => {
console.log("***********************************************************");
    console.log("Ville :", weatherData.name);
    console.log("Description :", weatherData.weather[0].description);
    console.log("Température :", weatherData.main.temp + " °C");
    console.log("Humidité :", weatherData.main.humidity + " %");
  });
}
displayWeather("Sousse");

axios.get("https://openlibrary.org/search.json?q=javascript")
  .then(response => {
    const book = response.data.docs[0];
    console.log("***********************************************************");
    console.log("Titre :", book.title);
    console.log("Auteur :", book.author_name?.[0]);
    console.log("Année :", book.first_publish_year);
  })
  .catch(error => {
    console.error("Erreur Open Library :", error.message);
  });


axios.get("https://api.nasa.gov/planetary/apod?api_key=Efuf8aDiZjWB0KuGVWgqpebQyfEa1UhOvHnWffST")

  .then(response => {
    const data = response.data;
    console.log("***********************************************************");
    console.log("Titre :", data.title);
    console.log("Date :", data.date);
    console.log("Description :", data.explanation.substring(0, 100) + "...");
  })
  .catch(error => {
    console.error("Erreur NASA API :", error.message);
  });

axios.get("https://randomuser.me/api/")
  .then(response => {
    const user = response.data.results[0];

    if (!user) {
      console.log("Aucun utilisateur trouvé.");
      return;
    }
    console.log("***********************************************************");
    console.log("Nom :", user.name.first, user.name.last);
    console.log("Email :", user.email);
    console.log("Pays :", user.location.country);
    console.log("Téléphone :", user.phone);
  })
  .catch(error => {
    console.error("Erreur RandomUser API :", error.message);
  });