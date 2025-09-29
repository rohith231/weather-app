import { render, screen } from "@testing-library/react"
import WeatherResult from "../components/WeatherResult"
import type { WeatherData } from "../types/weather"

describe("WeatherResult", () => {
  const mockWeatherData: WeatherData = {
    city: "London",
    country: "United Kingdom",
    days: 7,
    averageTemperature: 15.5,
    unit: "°C",
    dateRange: {
      start: "2024-01-01",
      end: "2024-01-07",
    },
    cached: false,
  }

  it("renders weather data correctly", () => {
    render(<WeatherResult data={mockWeatherData} />)

    expect(screen.getByText("London")).toBeInTheDocument()
    expect(screen.getByText("United Kingdom")).toBeInTheDocument()
    expect(screen.getByText("7 days of data")).toBeInTheDocument()
    expect(screen.getByText("+15.5")).toBeInTheDocument()
    expect(screen.getByText("°C")).toBeInTheDocument()
  })

  it("shows cached indicator when data is cached", () => {
    const cachedData = { ...mockWeatherData, cached: true }
    render(<WeatherResult data={cachedData} />)

    expect(screen.getByText("Cached")).toBeInTheDocument()
  })

  it("displays correct temperature description for different ranges", () => {
    // Test warm weather
    const warmData = { ...mockWeatherData, averageTemperature: 26 }
    const { rerender } = render(<WeatherResult data={warmData} />)
    expect(screen.getByText("Very warm weather")).toBeInTheDocument()

    // Test pleasant weather
    const pleasantData = { ...mockWeatherData, averageTemperature: 20 }
    rerender(<WeatherResult data={pleasantData} />)
    expect(screen.getByText("Pleasant weather")).toBeInTheDocument()

    // Test cold weather
    const coldData = { ...mockWeatherData, averageTemperature: -10 }
    rerender(<WeatherResult data={coldData} />)
    expect(screen.getByText("Very cold weather")).toBeInTheDocument()
  })

  it("handles negative temperatures correctly", () => {
    const coldData = { ...mockWeatherData, averageTemperature: -5.2 }
    render(<WeatherResult data={coldData} />)

    expect(screen.getByText("-5.2")).toBeInTheDocument()
  })
})
