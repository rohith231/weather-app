const express = require("express")
const weatherService = require("../services/weatherService")
const cacheService = require("../services/cacheService")

const router = express.Router()

/**
 * @swagger
 * /weather/average:
 *   get:
 *     summary: Get average temperature for a city over specified days
 *     parameters:
 *       - in: query
 *         name: city
 *         required: true
 *         schema:
 *           type: string
 *         description: City name
 *       - in: query
 *         name: days
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 30
 *         description: Number of days to calculate average (1-30)
 *     responses:
 *       200:
 *         description: Average temperature calculated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 city:
 *                   type: string
 *                 days:
 *                   type: integer
 *                 averageTemperature:
 *                   type: number
 *                 unit:
 *                   type: string
 *                 cached:
 *                   type: boolean
 *       400:
 *         description: Bad request - missing or invalid parameters
 *       404:
 *         description: City not found
 *       500:
 *         description: Internal server error
 */
router.get("/average", async (req, res) => {
  try {
    const { city, days } = req.query

    // Validation
    if (!city || !days) {
      return res.status(400).json({
        error: "Missing required parameters",
        message: "Both city and days parameters are required",
      })
    }

    const daysNum = Number.parseInt(days)
    if (isNaN(daysNum) || daysNum < 1 || daysNum > 30) {
      return res.status(400).json({
        error: "Invalid days parameter",
        message: "Days must be a number between 1 and 30",
      })
    }

    // Check cache first
    const cacheKey = `weather:${city.toLowerCase()}:${daysNum}`
    const cachedResult = await cacheService.get(cacheKey)

    if (cachedResult) {
      return res.json({
        ...cachedResult,
        cached: true,
      })
    }

    // Fetch weather data
    const weatherData = await weatherService.getAverageTemperature(city, daysNum)

    // Cache the result for 10 minutes
    await cacheService.set(cacheKey, weatherData, 600)

    res.json({
      ...weatherData,
      cached: false,
    })
  } catch (error) {
    console.error("Weather API error:", error)

    if (error.message.includes("City not found")) {
      return res.status(404).json({
        error: "City not found",
        message: "The specified city could not be found",
      })
    }

    res.status(500).json({
      error: "Failed to fetch weather data",
      message: "An error occurred while processing your request",
    })
  }
})

module.exports = router
