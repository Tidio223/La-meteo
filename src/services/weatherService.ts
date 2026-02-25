import axios from "axios";
import type { WeatherData } from "../types/weather";
const API_KEY = "8040146a351c8340620b1b40d12b727f";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

export const fetchWeather = async (city: string): Promise<WeatherData> => {
  const response = await axios.get(BASE_URL, {
    params: {
      q: city,
      appid: API_KEY,
      units: "metric",
      lang: "fr",
    },
  });

  return response.data;
};