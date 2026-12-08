import {
  SEPARATORS_TEXT,
  WEIRD_TEXT,
  type WeirdTextUnion,
  WHITESPACE_TEXT,
} from '../../internal/fixtures.js'
import { type PascalCase, pascalCase } from './pascal-case.js'

namespace TypeTransforms {
  type test = Expect<
    Equal<
      PascalCase<WeirdTextUnion>,
      | 'SomeWeirdCased$*String1986FooBarWForWumbo'
      | 'WheresTheLeakMaam'
      | 'DontDistributeUnions'
    >
  >
}

describe('pascalCase', () => {
  test('with no words', () => {
    const empty = pascalCase('')
    const whitespace = pascalCase('   ')
    const separators = pascalCase('-_')
    expect(empty).toEqual('')
    expect(whitespace).toEqual('')
    expect(separators).toEqual('')
    type test = Expect<
      Equal<[typeof empty, typeof whitespace, typeof separators], ['', '', '']>
    >
  })

  test('casing functions', () => {
    const expected = 'SomeWeirdCased$*String1986FooBarWForWumbo' as const
    const result = pascalCase(WEIRD_TEXT)
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })
  test('with various separators', () => {
    const result = pascalCase(SEPARATORS_TEXT)
    const expected = 'OneTwoThreeFourFiveSixSevenEightNineTen'
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })
  test('with whitespace separators', () => {
    const result = pascalCase(WHITESPACE_TEXT)
    const expected = 'HelloWorldFooBar'
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })
})
