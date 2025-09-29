const axios = require("axios")
const weatherService = require("../services/weatherService")
const jest = require("jest") // Declare the jest variable

jest.mock("axios")
const mockedAxios = axios

describe("WeatherService", () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe("getCoordinates", () => {
    it("should return coordinates for valid city", async () => {
      const mockResponse = {
        data: {
          results: [
            {
              latitude: 51.5074,
              longitude: -0.1278,
              name: "London",
              country: "United Kingdom",
            },
          ],
        },
      }

      mockedAxios.get.mockResolvedValue(mockResponse)

      const result = await weatherService.getCoordinates("London")

      expect(result).toEqual({
        latitude: 51.5074,
        longitude: -0.1278,
        name: "London",
        country: "United Kingdom",
      })
    })

    it("should throw error for city not found", async () => {
      const mockResponse = {
        data: {
          results: [],
        },
      }

      mockedAxios.get.mockResolvedValue(mockResponse)

      await expect(weatherService.getCoordinates("NonexistentCity")).rejects.toThrow("City not found")
    })
  })

  describe("getAverageTemperature", () => {
    it("should calculate average temperature correctly", async () => {
      // Mock coordinates response
      const mockCoordinatesResponse = {
        data: {
          results: [
            {
              latitude: 51.5074,
              longitude: -0.1278,
              name: "London",
              country: "United Kingdom",
            },
          ],
        },
      }

      // Mock weather response
      const mockWeatherResponse = {
        data: {
          daily: {
            time: ["2024-01-01", "2024-01-02", "2024-01-03"],
            temperature_2m_mean: [10.5, 12.3, 8.7],
          },
        },
      }

      mockedAxios.get.mockResolvedValueOnce(mockCoordinatesResponse).mockResolvedValueOnce(mockWeatherResponse)

      const result = await weatherService.getAverageTemperature("London", 3)

      expect(result).toEqual({
        city: "London",
        country: "United Kingdom",
        days: 3,
        averageTemperature: 10.5, // (10.5 + 12.3 + 8.7) / 3 = 10.5
        unit: "°C",
        dateRange: {
          start: "2024-01-01",
          end: "2024-01-03",
        },
      })
    })

    it("should handle null temperature values", async () => {
      const mockCoordinatesResponse = {
        data: {
          results: [
            {
              latitude: 51.5074,
              longitude: -0.1278,
              name: "London",
              country: "United Kingdom",
            },
          ],
        },
      }

      const mockWeatherResponse = {
        data: {
          daily: {
            time: ["2024-01-01", "2024-01-02", "2024-01-03"],
            temperature_2m_mean: [10.0, null, 20.0],
          },
        },
      }

      mockedAxios.get.mockResolvedValueOnce(mockCoordinatesResponse).mockResolvedValueOnce(mockWeatherResponse)

      const result = await weatherService.getAverageTemperature("London", 3)

      expect(result.averageTemperature).toBe(15.0) // (10.0 + 20.0) / 2
      expect(result.days).toBe(2) // Only valid temperatures counted
    })
  })
})
