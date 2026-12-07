import { type KebabKeys, kebabKeys } from './kebab-keys.js'

namespace TypeTransforms {
  type test = Expect<
    Equal<
      KebabKeys<{
        someValue: { deepNested: true }
        otherValue: true
      }>,
      { 'some-value': { deepNested: true }; 'other-value': true }
    >
  >
}

test('kebabKeys', () => {
  const expected = {
    some: { deepNested: { value: true } },
    'other-value': true,
  }
  const result = kebabKeys({
    some: { deepNested: { value: true } },
    otherValue: true,
  })
  expect(result).toEqual(expected)
  type test = Expect<Equal<typeof result, typeof expected>>
})

test('kebabKeys with whitespace in keys', () => {
  const expected = { 'some-value': true, 'other-value': { 'deep\tvalue': 1 } }
  const result = kebabKeys({
    '\tsome\nvalue ': true,
    'other\r\nvalue': { 'deep\tvalue': 1 },
  })
  expect(result).toEqual(expected)
  type test = Expect<Equal<typeof result, typeof expected>>
})
