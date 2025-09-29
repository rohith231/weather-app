"use client"

import type { WeatherData } from "../types/weather"

interface WeatherResultProps {
  data: WeatherData
}

export default function WeatherResult({ data }: WeatherResultProps) {
  const formatTemperature = (temp: number) => {
    return temp > 0 ? `+${temp}` : temp.toString()
  }

  const getTemperatureColor = (temp: number) => {
    if (temp >= 25) return "text-red-600"
    if (temp >= 15) return "text-orange-600"
    if (temp >= 5) return "text-yellow-600"
    if (temp >= -5) return "text-blue-600"
    return "text-blue-800"
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-900">Weather Results</h2>
        {data.cached && (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            Cached
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Location Info */}
        <div className="space-y-3">
          <div>
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Location</h3>
            <p className="text-lg font-semibold text-gray-900">
              {data.city}
              {data.country && <span className="text-sm font-normal text-gray-600 ml-2">{data.country}</span>}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Period</h3>
            <p className="text-sm text-gray-700">
              {data.days} day{data.days !== 1 ? "s" : ""} of data
            </p>
            {data.dateRange && (
              <p className="text-xs text-gray-500">
                {data.dateRange.start} to {data.dateRange.end}
              </p>
            )}
          </div>
        </div>

        {/* Temperature Info */}
        <div className="space-y-3">
          <div>
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Average Temperature</h3>
            <div className="flex items-baseline">
              <span className={`text-3xl font-bold ${getTemperatureColor(data.averageTemperature)}`}>
                {formatTemperature(data.averageTemperature)}
              </span>
              <span className="text-lg text-gray-600 ml-1">{data.unit}</span>
            </div>
          </div>

          {/* Temperature Description */}
          <div className="text-sm text-gray-600">
            {data.averageTemperature >= 25 && "Very warm weather"}
            {data.averageTemperature >= 15 && data.averageTemperature < 25 && "Pleasant weather"}
            {data.averageTemperature >= 5 && data.averageTemperature < 15 && "Cool weather"}
            {data.averageTemperature >= -5 && data.averageTemperature < 5 && "Cold weather"}
            {data.averageTemperature < -5 && "Very cold weather"}
          </div>
        </div>
      </div>

      {/* Additional Info */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex items-center text-xs text-gray-500">
          <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
              clipRule="evenodd"
            />
          </svg>
          Data provided by Open-Meteo API
          {data.cached && " • Retrieved from cache"}
        </div>
      </div>
    </div>
  )
}
