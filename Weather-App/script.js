
const apiKey = "19b6e5d255f251abbed0d49689d90a12";
const apiURL = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
    const response = await fetch(apiURL + city + `&appid=${apiKey}`);
    var data = await response.json();
    console.log(data);

    document.querySelector(".temperature h1").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".city h1").innerHTML = data.name;
    document.querySelector(".humidity h3").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind h3").innerHTML = Math.round(data.wind.speed) + "km/h";
    
    if(data.weather[0].main == "Clouds"){
        weatherIcon.src = "images/clouds.png"
    }
    
    else if(data.weather[0].main == "Rain"){
        weatherIcon.src = "images/rain.png"
    }
    else if(data.weather[0].main == "Fog"){
        weatherIcon.src = "images/smog.png"
    }
    else if(data.weather[0].main == "Snow"){
        weatherIcon.src = "images/snow.png"
    }
    else{
        weatherIcon.src = "images/sunny.png"
    }

    document.querySelector(".container2").style.display = "block";
    
}

searchBtn.addEventListener("click", ()=>{
    checkWeather(searchBox.value);

})


