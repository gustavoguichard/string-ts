import * as stringTs from './index.js'

namespace TypeTests {
  type test = Expect<
    Equal<
      Extract<keyof typeof stringTs, `to${string}Case`>,
      'toLowerCase' | 'toUpperCase'
    >
  >
}

describe('removed aliases', () => {
  test.each([
    'toCamelCase',
    'toConstantCase',
    'toDelimiterCase',
    'toKebabCase',
    'toPascalCase',
    'toSnakeCase',
    'toTitleCase',
  ])('%s is no longer exported', (name) => {
    expect(name in stringTs).toBe(false)
  })
})
