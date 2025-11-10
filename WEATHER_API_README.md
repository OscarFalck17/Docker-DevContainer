# Weather API TypeScript Function

A simple TypeScript function to fetch weather data from any weather API.

## Features

- TypeScript support with full type definitions
- Simple and clean API interface
- Support for custom weather API endpoints
- Error handling
- Example usage included

## Installation

1. Install dependencies:
```bash
npm install
```

2. Build the TypeScript code:
```bash
npm run build
```

## Usage

### Basic Usage

```typescript
import { getWeather } from './weatherApi';

const weather = await getWeather('London', 'your-api-key-here');
console.log(weather);
```

### Output Example

```typescript
{
  temperature: 15.5,
  description: 'partly cloudy',
  humidity: 72,
  windSpeed: 4.2,
  city: 'London'
}
```

### Custom API URL

You can use any weather API by providing a custom URL:

```typescript
const weather = await getWeather(
  'Paris',
  'your-api-key',
  'https://api.yourweatherservice.com/current'
);
```

## API Reference

### `getWeather(city: string, apiKey: string, apiUrl?: string): Promise<WeatherData>`

Fetches weather data from a weather API.

**Parameters:**
- `city` (string): The city name to get weather for
- `apiKey` (string): The API key for the weather service
- `apiUrl` (string, optional): Custom API URL (defaults to OpenWeatherMap)

**Returns:**
- `Promise<WeatherData>`: Promise that resolves to weather data

### `WeatherData` Interface

```typescript
interface WeatherData {
  temperature: number;  // Temperature in Celsius
  description: string;  // Weather description
  humidity: number;     // Humidity percentage
  windSpeed: number;    // Wind speed in m/s
  city: string;        // City name
}
```

## Running the Example

To run the example:

```bash
npm start
```

Note: You'll need to replace `'your-api-key-here'` in `src/example.ts` with an actual API key from [OpenWeatherMap](https://openweathermap.org/api) or your preferred weather service.

## Default API

By default, this function uses the OpenWeatherMap API (https://api.openweathermap.org/data/2.5/weather). To use it:

1. Sign up for a free API key at [OpenWeatherMap](https://openweathermap.org/api)
2. Replace the placeholder API key in your code
3. Run your application

## Error Handling

The function includes error handling for:
- Network failures
- Invalid API responses
- Failed HTTP requests

Example:
```typescript
try {
  const weather = await getWeather('InvalidCity', 'invalid-key');
} catch (error) {
  console.error('Error fetching weather:', error.message);
}
```

## License

ISC
