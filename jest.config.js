const nextJest = require('next/jest');

const createJestConfig = nextJest({
  dir: './',
});

const customJestConfig = {
  testEnvironment: 'jest-environment-jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testMatch: ['<rootDir>/tests/**/*.test.{js,jsx}'],
  collectCoverageFrom: [
    'src/components/**/*.{js,jsx}',
    'src/services/**/*.{js,jsx}',
    'src/store/**/*.{js,jsx}',
    'src/utils/**/*.{js,jsx}',
    'src/hooks/**/*.{js,jsx}',
  ],
};

module.exports = createJestConfig(customJestConfig);
