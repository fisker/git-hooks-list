import fiskerEslintConfig from '@fisker/eslint-config'

export default [
  ...fiskerEslintConfig,
  {
    rules: {
      'unicorn/prefer-continue': 'off',
    },
  },
]
