const dotenv = require("dotenv");

dotenv.config({
  path: ".env",
});

module.exports = {
  moduleDirectories: ["node_modules", "<rootDir>", "/controllers/", "/routes/"],
  testTimeout: 60000,
  testEnvironment: "node",
  collectCoverage: false,
  verbose: true,
  runner: "jest-runner",
};
