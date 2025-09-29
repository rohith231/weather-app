"use client"

import { render, screen, fireEvent, waitFor } from "@testing-library/react"
import WeatherForm from "../components/WeatherForm"
import { jest } from "@jest/globals"

describe("WeatherForm", () => {
  const mockOnSubmit = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it("renders form elements correctly", () => {
    render(<WeatherForm onSubmit={mockOnSubmit} loading={false} />)

    expect(screen.getByLabelText(/city name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/number of days/i)).toBeInTheDocument()
    expect(screen.getByRole("button", { name: /get average temperature/i })).toBeInTheDocument()
  })

  it("calls onSubmit with correct values", async () => {
    render(<WeatherForm onSubmit={mockOnSubmit} loading={false} />)

    const cityInput = screen.getByLabelText(/city name/i)
    const daysInput = screen.getByLabelText(/number of days/i)
    const submitButton = screen.getByRole("button", { name: /get average temperature/i })

    fireEvent.change(cityInput, { target: { value: "London" } })
    fireEvent.change(daysInput, { target: { value: "5" } })
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith("London", 5)
    })
  })

  it("disables form when loading", () => {
    render(<WeatherForm onSubmit={mockOnSubmit} loading={true} />)

    const cityInput = screen.getByLabelText(/city name/i)
    const daysInput = screen.getByLabelText(/number of days/i)
    const submitButton = screen.getByRole("button")

    expect(cityInput).toBeDisabled()
    expect(daysInput).toBeDisabled()
    expect(submitButton).toBeDisabled()
    expect(submitButton).toHaveTextContent(/fetching weather/i)
  })

  it("prevents submission with empty city", () => {
    render(<WeatherForm onSubmit={mockOnSubmit} loading={false} />)

    const submitButton = screen.getByRole("button", { name: /get average temperature/i })
    expect(submitButton).toBeDisabled()
  })

  it("validates days input range", () => {
    render(<WeatherForm onSubmit={mockOnSubmit} loading={false} />)

    const daysInput = screen.getByLabelText(/number of days/i)
    expect(daysInput).toHaveAttribute("min", "1")
    expect(daysInput).toHaveAttribute("max", "30")
  })
})
