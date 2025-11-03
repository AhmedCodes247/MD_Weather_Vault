let firstInput = document.querySelector("#firstInput");
let btn = document.querySelector("#btn");
let resultPara = document.querySelector("#resultPara");

async function checkNow() {
  let cityName = firstInput.value.toLowerCase().trim();
  if (cityName === "") {
    resultPara.textContent = "please filled the all field";
    resultPara.style.color = "red";
    resultPara.style.fontSize = "18px";
  }
  else {

    let URL = `https://api.weatherapi.com/v1/current.json?key=7bd3655ef75a4c989ac155721250211&q=${cityName}`;
    // Jab fetch ho raha ho to ye dikhao
    resultPara.innerHTML = `<p>Loading... ⏳</p>`;
    let response = await fetch(URL)
    console.log(response);
    let data = await response.json()
    console.log(data);
    resultPara.innerHTML = `
    <h2>${data.location.country}</h2>  <h2>${data.location.name}</h2>
    <img src="https:${data.current.condition.icon}" alt="weather">
    <p>🌡️ temperatuere: ${data.current.temp_c}°C</p>
    <p>🌤️ condition: ${data.current.condition.text}</p>
    <p>💧 humidity: ${data.current.humidity}</p>
    <p>💨 wind: ${data.current.wind}</p>
    <p>👁️ feels like: ${data.current.feelsLike_c}°C</p>

  `}

}
btn.addEventListener("click", checkNow);