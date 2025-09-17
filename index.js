import { cities, latitudes, longitudes, months, daysOfWeek } from "./inform.js";

let weather_url = "";
let infocontainer = document.querySelector(".hourly");
let city = document.querySelector("#city");
let minmaxtemp = document.querySelector(".minmax");
let date = document.querySelector(".date"); // date,cloud,max-min temp
let infoheader = document.querySelectorAll(".time"); //current time and further time
let temp = document.querySelectorAll(".temp");
let Currenttemp = document.querySelector("#finTemp"); //current temp and further temp
let icons = document.querySelectorAll("i");
let weatherdescription = document.querySelector(".weathernow");
let hourl = document.querySelector("#hour"); //hour click button
let precipitation = document.querySelector("#pre"); //precipitation click button
let day = document.querySelector("#daily"); //daily click button
let select = document.querySelector("select");
let detailbutton = document.querySelector("#detailbutton");
let details = document.querySelector(".detail");
let loadingpopup = document.querySelector(".loadingpopup");

let description = "";
let CurrTime = "";
function loadCities() {
  for (let i = 0; i < cities.length; i++) {
    let option = document.createElement("option");
    option.value = `${cities[i]}`;
    option.id = `${i}`;
    option.innerText = `${cities[i]}`;
    select.append(option);
  }
  select.addEventListener("change", async function () {
    loadingpopup.style.display = "flex";
    let selectedvalue = this.value;
    weather_url = `https://api.open-meteo.com/v1/forecast?latitude=${latitudes[selectedvalue]}&longitude=${longitudes[selectedvalue]}&daily=temperature_2m_max,temperature_2m_min,weather_code,temperature_2m_mean&hourly=temperature_2m,uv_index,cloud_cover,visibility,wind_speed_10m,weather_code,precipitation_probability&current=temperature_2m&timezone=auto`;
    await fetch(weather_url).then((response) => {
      GetWeather(response);
      hourl.click();
      loadingpopup.style.display = "none";
      city.innerHTML = selectedvalue;
    });
  });
}
function weather(wCode, x) {
  let icon = icons[x + 1].classList.item(1);
  if (wCode === 0) {
    description = "Clear sky";
    if (CurrTime > 18 || CurrTime < 5) {
      icons[x + 1].classList.remove(icon);
      icons[x + 1].classList.add("fa-moon");
    }
  } else if ([1, 2, 3].includes(wCode)) {
    description = "Overcast";
    icons[x + 1].classList.remove(icon);
    icons[x + 1].classList.add("fa-cloud");
    if (CurrTime > 18 || CurrTime < 5) {
      icons[x + 1].classList.remove(icon);
      icons[x + 1].classList.add("fa-cloud-moon");
    }
  } else if ([45, 48].includes(wCode)) {
    description = "Fog";
    icons[x + 1].classList.remove(icon);
    icons[x + 1].classList.add("fa-smog");
  } else if ([51, 53, 55].includes(wCode)) {
    description = "Drizzle";
    icons[x + 1].classList.remove(icon);
    icons[x + 1].classList.add("fa-cloud-rain");
  } else if ([56, 57].includes(wCode)) {
    description = "Freezing Drizzle";
    icons[x + 1].classList.remove(icon);
    icons[x + 1].classList.add("fa-cloud-rain");
  } else if ([61, 63, 65].includes(wCode)) {
    description = "Rain";
    icons[x + 1].classList.remove(icon);
    icons[x + 1].classList.add("fa-cloud-showers-heavy");
    if (CurrTime > 18 || CurrTime < 5) {
      icons[x + 1].classList.remove(icon);
      icons[x + 1].classList.add("fa-cloud-moon-rain");
    }
  } else if ([66, 67].includes(wCode)) {
    description = "Freezing Rain";
    icons[x + 1].classList.remove(icon);
    icons[x + 1].classList.add("fa-cloud-showers-heavy");
    if (CurrTime > 18 || CurrTime < 5) {
      icons[x + 1].classList.remove(icon);
      icons[x + 1].classList.add("fa-cloud-moon-rain");
    }
  } else if ([71, 73, 75].includes(wCode)) {
    description = "Snow fall";
    icons[x + 1].classList.remove(icon);
    icons[x + 1].classList.add("fa-snowflake");
  } else if (wCode === 77) {
    description = "Snow grains";
    icons[x + 1].classList.remove(icon);
    icons[x + 1].classList.add("fa-snowflake");
  } else if ([80, 81, 82].includes(wCode)) {
    description = "Rain showers";
    icons[x + 1].classList.remove(icon);
    icons[x + 1].classList.add("fa-cloud-showers-water");
  } else if ([85, 86].includes(wCode)) {
    description = "Snow showers";
    icons[x + 1].classList.remove(icon);
    icons[x + 1].classList.add("fa-snowflake");
  } else if (wCode === 95) {
    description = "Thunderstorm";
    icons[x + 1].classList.remove(icon);
    icons[x + 1].classList.add("fa-cloud-bolt");
  } else if ([96, 99].includes(wCode)) {
    description = "Thunderstorm with hail";
    icons[x + 1].classList.remove(icon);
    icons[x + 1].classList.add("fa-cloud-bolt");
  }
}
let GetWeather = async (res) => {
  let response = await res.json();
  console.log(response);
  const Precipitaion_prob = response.hourly.precipitation_probability;
  CurrTime = parseInt(response.current.time.slice(11, 13));
  const ChangeData = () => {
    //changing temperature and time
    for (let j = CurrTime, x = 0; j < CurrTime + 4; j++, x++) {
      if (x == 0) infoheader[x].innerText = "NOW";
      else {
        infoheader[x].innerText = j < 12 || j == 24 ? `${j} AM` : `${j} PM`;
      }
      temp[x].innerText = `${response.hourly.temperature_2m[j]}°C`;
      let weatherCode = response.hourly.weather_code[j];
      weather(weatherCode, x);
    }

    let Currdate = `${response.daily.time[0].slice(8)} ${
      months[response.daily.time[0].slice(5, 7) - 1]
    } ${response.daily.time[0].slice(0, 4)}`;
    date.innerText = Currdate; // changing the date
    weatherdescription.innerText = description; //changing the weather description
    minmaxtemp.innerText = `${response.daily.temperature_2m_max[0]}°C/${response.daily.temperature_2m_min[0]}°C`;
    Currenttemp.innerText = `${response.current.temperature_2m}°C`;
    icons[0].setAttribute("class", icons[1].getAttribute("class"));
  };
  ChangeData();
  hourl.addEventListener("click", () => {
    details.style.display = "none";
    infocontainer.style.display = "flex";
    ChangeData();
  });
  precipitation.addEventListener("click", () => {
    details.style.display = "none";
    infocontainer.style.display = "flex";
    ChangeData();
    let i = CurrTime;
    temp.forEach((data) => {
      data.innerText = `${Precipitaion_prob[i]} %`;
      i++;
    });
  });
  day.addEventListener("click", () => {
    details.style.display = "none";
    infocontainer.style.display = "flex";
    let t = 0;
    for (let j = 0, x = 0; j < 4; j++, x++) {
      if (j == 0) {
        infoheader[j].innerText = "TODAY";
      } else {
        const dateobject = new Date();
        const dayIndex = dateobject.getDay();
        if (dayIndex < 4) {
          infoheader[j].innerText = `${daysOfWeek[dayIndex + x]}`;
        } else {
          if (daysOfWeek[dayIndex + x]) {
            infoheader[j].innerText = `${daysOfWeek[dayIndex + x]}`;
          } else {
            infoheader[j].innerText = `${daysOfWeek[t]}`;
            t++;
          }
        }
      }
      weather(response.daily.weather_code[j], x);
      temp[j].innerText = `${response.daily.temperature_2m_mean[j]} °C`;
    }
  });
  detailbutton.addEventListener("click", () => {
    infocontainer.style.display = "none";
    details.style.display = "block";
    let uv_index = document.querySelector("#uv-index");
    let visibility = document.querySelector("#visibility");
    let wind = document.querySelector("#windspeed");
    uv_index.innerText = `${response.hourly.uv_index[CurrTime]}`;
    visibility.innerText = `${response.hourly.visibility[CurrTime] / 1000} km`;
    wind.innerText = `${response.hourly.wind_speed_10m[CurrTime]} km/hr`;
  });
};
window.onload = () => {
  loadCities();
  select.dispatchEvent(new Event("change"));
};
