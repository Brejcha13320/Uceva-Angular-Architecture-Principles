import presets from 'jest-preset-angular/presets/index.js';

export default {
    ...presets.createCjsPreset({
        testEnvironment: 'jest-preset-angular/environments/jest-jsdom-env',
    }),
    setupFilesAfterEnv: ['<rootDir>/setup-jest.ts'],
    coverageReporters: ['html', 'text', 'lcov', 'json', 'clover'],
    verbose: true,
};
