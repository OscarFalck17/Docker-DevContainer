import { getWeather, WeatherData } from './weatherApi';

/**
 * Example usage of the getWeather function
 */
async function main() {
  // Example API key - in real usage, this should come from environment variables
  const apiKey = 'your-api-key-here';
  const city = 'London';

  try {
    console.log(`Fetching weather for ${city}...`);
    const weather: WeatherData = await getWeather(city, apiKey);
    
    console.log('\nWeather Information:');
    console.log(`City: ${weather.city}`);
    console.log(`Temperature: ${weather.temperature}°C`);
    console.log(`Description: ${weather.description}`);
    console.log(`Humidity: ${weather.humidity}%`);
    console.log(`Wind Speed: ${weather.windSpeed} m/s`);
  } catch (error) {
    console.error('Error:', error instanceof Error ? error.message : 'Unknown error');
  }
}

// Run the example if this file is executed directly
if (require.main === module) {
  main();
}
