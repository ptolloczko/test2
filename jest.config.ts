import type { Config } from "jest";

const config: Config = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
    "\\.module\\.css$": "<rootDir>/__mocks__/styleMock.ts",
  },
  transform: {
    "^.+\\.tsx?$": ["babel-jest", { presets: ["next/babel"] }],
  },
};

export default config;
