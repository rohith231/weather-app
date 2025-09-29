"use client"

import type React from "react"

import { useState } from "react"

interface WeatherFormProps {
  onSubmit: (city: string, days: number) => void
  loading: boolean
}

export default function WeatherForm({ onSubmit, loading }: WeatherFormProps) {
  const [city, setCity] = useState("")
  const [days, setDays] = useState(7)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (city.trim()) {
      onSubmit(city.trim(), days)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">
          City Name
        </label>
        <input
          type="text"
          id="city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name (e.g., London, New York)"
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          required
          disabled={loading}
        />
      </div>

      <div>
        <label htmlFor="days" className="block text-sm font-medium text-gray-700 mb-1">
          Number of Days (1-30)
        </label>
        <input
          type="number"
          id="days"
          value={days}
          onChange={(e) => setDays(Number.parseInt(e.target.value) || 1)}
          min="1"
          max="30"
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          required
          disabled={loading}
        />
        <p className="text-xs text-gray-500 mt-1">
          Calculate average temperature over the past {days} day{days !== 1 ? "s" : ""}
        </p>
      </div>

      <button
        type="submit"
        disabled={loading || !city.trim()}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {loading ? "Fetching Weather..." : "Get Average Temperature"}
      </button>
    </form>
  )
}
