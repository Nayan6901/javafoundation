document.addEventListener("DOMContentLoaded", () => {
  const cityinput = document.getElementById("city-input");
  const getweatherbtn = document.getElementById("get-weather-btn");
  const weatherinfo = document.getElementById("weather-info");
  const cityname = document.getElementById("city-name");
  const temp = document.getElementById("temperature");
  const descr = document.getElementById("description");
  const erroemsg = document.getElementById("error-message");
  const API_KEY = "961cdfd72f53f674a70cbfccbf9066b2";

  getweatherbtn.addEventListener("click", async () => {
    let city = cityinput.value.trim();
    if (!city) return;
    //server may thoe error
    //server/database is always in another continent

    try {
      const weatherdata = await fetchweatherdata(city);
      displaydata(weatherdata);
    } catch (error) {
      showerror();
    }
  });
  async function fetchweatherdata(city) {
    //get the data
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("City not found");
    }
    const data = await response.json();
    return data;
  }
  function displaydata(data) {
    //display the data
    console.log(data);
    const { name, main, weather } = data;
    cityname.textContent = name;
    temp.textContent = `Temperature:${main.temp}`;

    descr.textContent = `Weather: ${weather[0].description}`;
    weatherinfo.classList.remove("hidden");
    erroemsg.classList.add("hidden");
  }
  function showerror() {
    //show error
    weatherinfo.classList.remove("hidden");
    erroemsg.classList.add("hidden");
  }
});
