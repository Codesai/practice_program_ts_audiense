/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
    coverageDirectory: "reports/coverage",
    coverageReporters: ["lcov", "text"],
    preset: 'ts-jest',
    testEnvironment: 'node',
    verbose: true,
    testPathIgnorePatterns: [
        "<rootDir>/build/",
        "<rootDir>/node_modules/",
        "<rootDir>/.stryker-tmp"
    ]
};
