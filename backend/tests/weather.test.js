const request = require("supertest")
const app = require("../server")
const weatherService = require("../services/weatherService")
const cacheService = require("../services/cacheService")
const jest = require("jest") // Import jest to fix the undeclared variable error

// Mock the services
jest.mock("../services/weatherService")
jest.mock("../services/cacheService")

describe("Weather API", () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe("GET /weather/average", () => {
    it("should return average temperature for valid city and days", async () => {
      const mockWeatherData = {
        city: "London",
        country: "United Kingdom",
        days: 7,
        averageTemperature: 15.5,
        unit: "°C",
        dateRange: {
          start: "2024-01-01",
          end: "2024-01-07",
        },
      }

      cacheService.get.mockResolvedValue(null)
      weatherService.getAverageTemperature.mockResolvedValue(mockWeatherData)
      cacheService.set.mockResolvedValue()

      const response = await request(app).get("/weather/average").query({ city: "London", days: 7 })

      expect(response.status).toBe(200)
      expect(response.body).toEqual({
        ...mockWeatherData,
        cached: false,
      })
      expect(weatherService.getAverageTemperature).toHaveBeenCalledWith("London", 7)
    })

    it("should return cached data when available", async () => {
      const mockCachedData = {
        city: "Paris",
        country: "France",
        days: 5,
        averageTemperature: 18.2,
        unit: "°C",
      }

      cacheService.get.mockResolvedValue(mockCachedData)

      const response = await request(app).get("/weather/average").query({ city: "Paris", days: 5 })

      expect(response.status).toBe(200)
      expect(response.body).toEqual({
        ...mockCachedData,
        cached: true,
      })
      expect(weatherService.getAverageTemperature).not.toHaveBeenCalled()
    })

    it("should return 400 for missing city parameter", async () => {
      const response = await request(app).get("/weather/average").query({ days: 7 })

      expect(response.status).toBe(400)
      expect(response.body.error).toBe("Missing required parameters")
    })

    it("should return 400 for missing days parameter", async () => {
      const response = await request(app).get("/weather/average").query({ city: "London" })

      expect(response.status).toBe(400)
      expect(response.body.error).toBe("Missing required parameters")
    })

    it("should return 400 for invalid days parameter", async () => {
      const response = await request(app).get("/weather/average").query({ city: "London", days: "invalid" })

      expect(response.status).toBe(400)
      expect(response.body.error).toBe("Invalid days parameter")
    })

    it("should return 400 for days parameter out of range", async () => {
      const response = await request(app).get("/weather/average").query({ city: "London", days: 35 })

      expect(response.status).toBe(400)
      expect(response.body.error).toBe("Invalid days parameter")
    })

    it("should return 404 for city not found", async () => {
      cacheService.get.mockResolvedValue(null)
      weatherService.getAverageTemperature.mockRejectedValue(new Error("City not found"))

      const response = await request(app).get("/weather/average").query({ city: "NonexistentCity", days: 7 })

      expect(response.status).toBe(404)
      expect(response.body.error).toBe("City not found")
    })

    it("should return 500 for service errors", async () => {
      cacheService.get.mockResolvedValue(null)
      weatherService.getAverageTemperature.mockRejectedValue(new Error("Service unavailable"))

      const response = await request(app).get("/weather/average").query({ city: "London", days: 7 })

      expect(response.status).toBe(500)
      expect(response.body.error).toBe("Failed to fetch weather data")
    })
  })

  describe("GET /health", () => {
    it("should return health status", async () => {
      const response = await request(app).get("/health")

      expect(response.status).toBe(200)
      expect(response.body.status).toBe("OK")
      expect(response.body.timestamp).toBeDefined()
    })
  })
})
