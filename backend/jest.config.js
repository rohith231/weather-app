module.exports = {
  testEnvironment: "node",
  collectCoverageFrom: ["services/**/*.js", "routes/**/*.js", "!**/node_modules/**"],
  coverageDirectory: "coverage",
  coverageReporters: ["text", "lcov", "html"],
  testMatch: ["**/tests/**/*.test.js"],
  setupFilesAfterEnv: ["<rootDir>/tests/setup.js"],
}
