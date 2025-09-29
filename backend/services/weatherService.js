const axios = require("axios")

class WeatherService {
  constructor() {
    this.baseURL = "https://api.open-meteo.com/v1"
  }

  async getCoordinates(city) {
    try {
      const response = await axios.get("https://geocoding-api.open-meteo.com/v1/search", {
        params: {
          name: city,
          count: 1,
          language: "en",
          format: "json",
        },
      })

      if (!response.data.results || response.data.results.length === 0) {
        throw new Error("City not found")
      }

      const result = response.data.results[0]
      return {
        latitude: result.latitude,
        longitude: result.longitude,
        name: result.name,
        country: result.country,
      }
    } catch (error) {
      if (error.message === "City not found") {
        throw error
      }
      throw new Error("Failed to get city coordinates")
    }
  }

  async getHistoricalWeather(latitude, longitude, days) {
    try {
      const endDate = new Date()
      const startDate = new Date()
      startDate.setDate(endDate.getDate() - days)

      const response = await axios.get(`${this.baseURL}/forecast`, {
        params: {
          latitude,
          longitude,
          daily: "temperature_2m_mean",
          start_date: startDate.toISOString().split("T")[0],
          end_date: endDate.toISOString().split("T")[0],
          timezone: "auto",
        },
      })

      return response.data
    } catch (error) {
      throw new Error("Failed to fetch weather data")
    }
  }

  async getAverageTemperature(city, days) {
    try {
      // Get city coordinates
      const coordinates = await this.getCoordinates(city)

      // Get historical weather data
      const weatherData = await this.getHistoricalWeather(coordinates.latitude, coordinates.longitude, days)

      // Calculate average temperature
      const temperatures = weatherData.daily.temperature_2m_mean
      const validTemperatures = temperatures.filter((temp) => temp !== null && temp !== undefined)

      if (validTemperatures.length === 0) {
        throw new Error("No temperature data available")
      }

      const averageTemperature = validTemperatures.reduce((sum, temp) => sum + temp, 0) / validTemperatures.length

      return {
        city: coordinates.name,
        country: coordinates.country,
        days: validTemperatures.length,
        averageTemperature: Math.round(averageTemperature * 10) / 10,
        unit: "°C",
        dateRange: {
          start: weatherData.daily.time[0],
          end: weatherData.daily.time[weatherData.daily.time.length - 1],
        },
      }
    } catch (error) {
      throw error
    }
  }
}

module.exports = new WeatherService()
