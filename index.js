const API_KEY = "cb70d2db20c4d21ca416be7b06b8daa6";
const cityImages = {
    Karachi: "https://i.pinimg.com/736x/99/d1/ac/99d1ac339cbcd45048e70d463bcf1ee9.jpg",
    Lahore: "https://i.pinimg.com/736x/99/d1/ac/99d1ac339cbcd45048e70d463bcf1ee9.jpg",
    Islamabad: "https://i.pinimg.com/736x/99/d1/ac/99d1ac339cbcd45048e70d463bcf1ee9.jpg",
    Multan: "https://i.pinimg.com/736x/99/d1/ac/99d1ac339cbcd45048e70d463bcf1ee9.jpg",
    Peshawar: "https://i.pinimg.com/736x/99/d1/ac/99d1ac339cbcd45048e70d463bcf1ee9.jpg",
    Quetta: "https://i.pinimg.com/736x/99/d1/ac/99d1ac339cbcd45048e70d463bcf1ee9.jpg",
    Sukkur: "https://i.pinimg.com/736x/99/d1/ac/99d1ac339cbcd45048e70d463bcf1ee9.jpg"
};
const body = document.body;
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (!city) {
        alert("Please enter city name");
        return;
    }
    getWeather(city);
});
async function getWeather(city){
    try{
        const res = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`
        );
        const data = await res.json();

        if(data.cod !== 200){
            alert("City not found!");
            return;
        }

        const realCity = data.name.split(" ")[0];

        if(cityImages[realCity]){
            body.style.backgroundImage = `url('${cityImages[realCity]}')`;
        } else {
            body.style.backgroundImage = "url('black.jpg')";
        }

        document.getElementById("temperature").innerText =
            Math.round(data.main.temp) + "°C";

        document.getElementById("weatherResult").innerHTML = `
            <h3>${data.name}, ${data.sys.country}</h3>
            <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
            <p class="text-capitalize">${data.weather[0].description}</p>
            <p>Feels Like: ${Math.round(data.main.feels_like)}°C</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Wind: ${data.wind.speed} m/s</p>
        `;

    }catch(error){
        alert("Error fetching weather");
        console.log(error);
    }
}

window.onload = () => {
    body.style.backgroundImage = "url('karachi.jpg')";
    getWeather("Karachi");
};