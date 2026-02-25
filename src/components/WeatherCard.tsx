import type { WeatherData } from "../types/weather";
interface Props {
  weather: WeatherData;
}

const WeatherCard = ({ weather }: Props) => {
  return (
    <div className="card">
      <h2>
        {weather.name}, {weather.sys.country}
      </h2>

      <h1>{Math.round(weather.main.temp)}°C</h1>
      <p>{weather.weather[0].description}</p>

      <div className="info">
        <p>Ressenti : {Math.round(weather.main.feels_like)}°C</p>
        <p>Humidité : {weather.main.humidity}%</p>
        <p>Nuages : {weather.clouds.all}%</p>
        <p>Vent : {weather.wind.speed} m/s</p>
      </div>
    </div>
  );
};

export default WeatherCard;