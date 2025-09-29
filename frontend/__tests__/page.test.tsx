import { render, screen, fireEvent, waitFor } from "@testing-library/react"
import Home from "../app/page"
import jest from "jest"

// Mock fetch
const mockFetch = jest.fn()
global.fetch = mockFetch

describe("Home Page", () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it("renders the main heading", () => {
    render(<Home />)
    expect(screen.getByText("Weather Data Aggregator")).toBeInTheDocument()
  })

  it("handles successful weather data fetch", async () => {
    const mockWeatherData = {
      city: "London",
      country: "United Kingdom",
      days: 7,
      averageTemperature: 15.5,
      unit: "°C",
      cached: false,
    }

    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockWeatherData,
    })

    render(<Home />)

    const cityInput = screen.getByLabelText(/city name/i)
    const submitButton = screen.getByRole("button", { name: /get average temperature/i })

    fireEvent.change(cityInput, { target: { value: "London" } })
    fireEvent.click(submitButton)

    // Check loading state
    expect(screen.getByText(/fetching weather data/i)).toBeInTheDocument()

    // Wait for results
    await waitFor(() => {
      expect(screen.getByText("Weather Results")).toBeInTheDocument()
      expect(screen.getByText("London")).toBeInTheDocument()
    })
  })

  it("handles API errors gracefully", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      json: async () => ({ message: "City not found" }),
    })

    render(<Home />)

    const cityInput = screen.getByLabelText(/city name/i)
    const submitButton = screen.getByRole("button", { name: /get average temperature/i })

    fireEvent.change(cityInput, { target: { value: "InvalidCity" } })
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText("Error")).toBeInTheDocument()
      expect(screen.getByText("City not found")).toBeInTheDocument()
    })
  })

  it("handles network errors", async () => {
    mockFetch.mockRejectedValueOnce(new Error("Network error"))

    render(<Home />)

    const cityInput = screen.getByLabelText(/city name/i)
    const submitButton = screen.getByRole("button", { name: /get average temperature/i })

    fireEvent.change(cityInput, { target: { value: "London" } })
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText("Error")).toBeInTheDocument()
      expect(screen.getByText("Network error")).toBeInTheDocument()
    })
  })
})
