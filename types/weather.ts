export interface WeatherData {
  city: string
  country?: string
  days: number
  averageTemperature: number
  unit: string
  dateRange?: {
    start: string
    end: string
  }
  cached: boolean
}
