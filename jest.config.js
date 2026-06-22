module.exports = {
  testEnvironment: 'node',
  testMatch: ['<rootDir>/test/unit/jest/**/*.test.js'],
  transform: {
    '^.+\\.js$': ['babel-jest', {
      presets: [
        ['@babel/preset-env', { targets: { node: 16 } }]
      ],
      plugins: [
        '@babel/plugin-proposal-class-properties',
        '@babel/plugin-proposal-export-default-from'
      ]
    }]
  },
  transformIgnorePatterns: [
    '/node_modules/(?!snabbdom|snabbdom-to-html)'
  ],
  moduleNameMapper: {
    '^common/(.*)$': '<rootDir>/src/common/$1',
    '^common$': '<rootDir>/src/common',
    '^muya/(.*)$': '<rootDir>/src/muya/$1',
    '^muya$': '<rootDir>/src/muya',
    '^main/(.*)$': '<rootDir>/src/main/$1',
    '^@/(.*)$': '<rootDir>/src/renderer/$1'
  }
}
