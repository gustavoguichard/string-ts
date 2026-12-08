import {
  SEPARATORS_TEXT,
  WEIRD_TEXT,
  type WeirdTextUnion,
  WHITESPACE_TEXT,
} from '../../internal/fixtures.js'
import { type TitleCase, titleCase } from './title-case.js'

namespace TypeTransforms {
  type test = Expect<
    Equal<
      TitleCase<WeirdTextUnion>,
      | 'Some Weird Cased $* String 1986 Foo Bar W For Wumbo'
      | 'Wheres The Leak Maam'
      | 'Dont Distribute Unions'
    >
  >
}

describe('titleCase', () => {
  test('with no words', () => {
    const empty = titleCase('')
    const whitespace = titleCase('   ')
    const separators = titleCase('-_')
    expect(empty).toEqual('')
    expect(whitespace).toEqual('')
    expect(separators).toEqual('')
    type test = Expect<
      Equal<[typeof empty, typeof whitespace, typeof separators], ['', '', '']>
    >
  })

  test('casing functions', () => {
    const expected =
      'Some Weird Cased $* String 1986 Foo Bar W For Wumbo' as const
    const result = titleCase(WEIRD_TEXT)
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })
  test('with various separators', () => {
    const result = titleCase(SEPARATORS_TEXT)
    const expected = 'One Two Three Four Five Six Seven Eight Nine Ten'
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })
  test('with whitespace separators', () => {
    const result = titleCase(WHITESPACE_TEXT)
    const expected = 'Hello World Foo Bar'
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })
})
