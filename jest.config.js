module.exports = {
  preset: "ts-jest",
  testEnvironment: "jsdom",
  roots: ["<rootDir>/app/components"],
  moduleFileExtensions: ["ts", "tsx", "js", "jsx"],
  setupFilesAfterEnv: ["@testing-library/jest-dom"], // ✅ just the package name
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/$1",
  },
};
