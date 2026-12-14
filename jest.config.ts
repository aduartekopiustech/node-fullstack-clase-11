import type { Config } from "jest";
import { createDefaultEsmPreset } from "ts-jest";

const config: Config = {
  ...createDefaultEsmPreset(),
  moduleNameMapper: {
    "^(\\.{1,2}/.*)\\.js$": "$1",
  },
  clearMocks: true,
  collectCoverage: true,
  collectCoverageFrom: ["src/classes/**/*.ts", "!src/**/*.test.ts"],
  coverageDirectory: "coverage",
  coverageProvider: "v8",
};

export default config;
