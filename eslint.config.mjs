import fiskerEslintConfig from '@fisker/eslint-config'

export default [
  ...fiskerEslintConfig,
  {
    rules: {
      'unicorn/name-replacements': [
        'error',
        {
          replacements: {
            repository: false,
          },
        },
      ],
      'unicorn/consistent-boolean-name': 'off',
    },
  },
]
