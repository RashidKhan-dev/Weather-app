async function getData() {
      const apikey = "48e3b0d25a57ffc559dae801827e398d";
      const city = prompt("Enter your city name");
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`);
      const data = await response.json();
      let weather={
        city:data.name,
        main: data.main,
        description: data.weather[0].description,
        icon: data.weather[0].icon,
        temp: data.main.temp,
        humidity: data.main.humidity,
        wind: data.wind.speed,
        clouds: data.clouds,
      }
      console.log(weather);
      
      
}
getData();
    
