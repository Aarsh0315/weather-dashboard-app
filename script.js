let search_btn =
document.querySelector(".btn")

let search_city =
document.querySelector(".search")

let city_name =
document.querySelector(".city-name")

let temperature =
document.querySelector(".degree")

let temp_range =
document.querySelector(".temp-range")

let condition =
document.querySelector(".weather-condition")

let wind =
document.querySelector(".wind")

let humidity =
document.querySelector(".humidity")

let icon =
document.querySelector(".weather-icon")

let mon_temp =
document.querySelector(".mon-temp")

let tue_temp =
document.querySelector(".tue-temp")

let wed_temp =
document.querySelector(".wed-temp")

let thu_temp =
document.querySelector(".thu-temp")

let fri_temp =
document.querySelector(".fri-temp")

let sat_temp =
document.querySelector(".sat-temp")

let sun_temp =
document.querySelector(".sun-temp")


search_btn.addEventListener(
"click",
async function(){

    let city =
    search_city.value;

    let api_key =
    "efb30039c5f549dbbb2121747262505";

    /* ONE URL */

    let url =
    `https://api.weatherapi.com/v1/forecast.json?key=${api_key}&q=${city}&days=5`;

    let response =
    await fetch(url)

    let data =
    await response.json()


    /* Current Weather */

    city_name.textContent =
    data.location.name

    temperature.textContent =
    data.current.temp_c + "°"

    condition.textContent =
    data.current.condition.text

    wind.textContent =
    "Wind " +
    data.current.wind_kph +
    "km/h"

    humidity.textContent =
    "💧 " +
    data.current.humidity +
    "%"

    temp_range.textContent =
    "Feels like " +
    data.current.feelslike_c +
    "°"

    icon.src =
    "https:" +
    data.current.condition.icon


    /* Forecast */

    mon_temp.textContent =
    data.forecast.forecastday[0].day.avgtemp_c + "°"

    tue_temp.textContent =
    data.forecast.forecastday[1].day.avgtemp_c + "°"

    wed_temp.textContent =
    data.forecast.forecastday[2].day.avgtemp_c + "°"

    thu_temp.textContent =
    data.forecast.forecastday[3].day.avgtemp_c + "°"

    fri_temp.textContent =
    data.forecast.forecastday[4].day.avgtemp_c + "°"
    console.log(data)

    sat_temp.textContent =
    data.forecast.forecastday[5].day.avgtemp_c + "°"
    console.log(data)

    sun_temp.textContent =
    data.forecast.forecastday[6].day.avgtemp_c + "°"
    console.log(data)
});

