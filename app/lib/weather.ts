import { weatherApp } from "../types/type";
export async function getWeather(city : string){
    const apikey = process.env.WEATHER_API_KEY;
    const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=2056a18c3cb74289bca72207261711&q=${city}`)
    const data = await response.json() as weatherApp;
    console.log(data);
    return data;


}