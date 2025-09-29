// Global test setup
process.env.NODE_ENV = "test"
process.env.PORT = 3002

const jest = require("jest")

// Suppress console logs during tests
if (process.env.NODE_ENV === "test") {
  console.log = jest.fn()
  console.error = jest.fn()
}
