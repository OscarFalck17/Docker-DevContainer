/**
 * Interface representing the weather data response
 */
export interface WeatherData {
  temperature: number;
  description: string;
  humidity: number;
  windSpeed: number;
  city: string;
}

/**
 * Interface for OpenWeatherMap API response
 */
interface OpenWeatherMapResponse {
  main: {
    temp: number;
    humidity: number;
  };
  weather: Array<{
    description: string;
  }>;
  wind: {
    speed: number;
  };
  name: string;
}

/**
 * Fetches weather data from a weather API
 * @param city - The city name to get weather for
 * @param apiKey - The API key for the weather service
 * @param apiUrl - Optional custom API URL (defaults to OpenWeatherMap)
 * @returns Promise with weather data
 */
export async function getWeather(
  city: string,
  apiKey: string,
  apiUrl?: string
): Promise<WeatherData> {
  const baseUrl = apiUrl || 'https://api.openweathermap.org/data/2.5/weather';
  const url = `${baseUrl}?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Weather API request failed: ${response.status} ${response.statusText}`);
    }

    const data = await response.json() as OpenWeatherMapResponse;

    return {
      temperature: data.main.temp,
      description: data.weather[0].description,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      city: data.name
    };
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Failed to fetch weather data: ${error.message}`);
    }
    throw new Error('Failed to fetch weather data: Unknown error');
  }
}
