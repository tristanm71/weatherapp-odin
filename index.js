const url = "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/30.1403%2C-95.4017?unitGroup=us&key=6G9VHX3TU2ZVJXMFZHMZP7X8E&contentType=json";

async function getWeatherData(){
    response = await fetch(url);
    weatherData = await response.json()
    console.log(weatherData)
} 

getWeatherData();