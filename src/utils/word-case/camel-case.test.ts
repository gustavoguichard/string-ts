import {
  SEPARATORS_TEXT,
  WEIRD_TEXT,
  type WeirdTextUnion,
  WHITESPACE_TEXT,
} from '../../internal/fixtures.js'
import { type CamelCase, camelCase } from './camel-case.js'

namespace TypeTransforms {
  type test = Expect<
    Equal<
      CamelCase<WeirdTextUnion>,
      | 'someWeirdCased$*String1986FooBarWForWumbo'
      | 'wheresTheLeakMaam'
      | 'dontDistributeUnions'
    >
  >
}

describe('camelCase', () => {
  test('with no words', () => {
    const empty = camelCase('')
    const whitespace = camelCase('   ')
    const separators = camelCase('-_')
    expect(empty).toEqual('')
    expect(whitespace).toEqual('')
    expect(separators).toEqual('')
    type test = Expect<
      Equal<[typeof empty, typeof whitespace, typeof separators], ['', '', '']>
    >
  })

  test('casing functions', () => {
    const expected = 'someWeirdCased$*String1986FooBarWForWumbo' as const
    const result = camelCase(WEIRD_TEXT)
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })
  test('with various separators', () => {
    const result = camelCase(SEPARATORS_TEXT)
    const expected = 'oneTwoThreeFourFiveSixSevenEightNineTen'
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })
  test('with whitespace separators', () => {
    const result = camelCase(WHITESPACE_TEXT)
    const expected = 'helloWorldFooBar'
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>

    const tabbed = camelCase('hello\tworld')
    expect(tabbed).toEqual('helloWorld')
    type test2 = Expect<Equal<typeof tabbed, 'helloWorld'>>
  })
})
