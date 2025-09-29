import jest from "jest"
import "@testing-library/jest-dom"

// Mock fetch for tests
global.fetch = jest.fn()

// Mock environment variables
process.env.NEXT_PUBLIC_API_URL = "http://localhost:3001"
