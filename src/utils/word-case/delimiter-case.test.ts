import {
  SEPARATORS_TEXT,
  WEIRD_TEXT,
  type WeirdTextUnion,
  WHITESPACE_TEXT,
} from '../../internal/fixtures.js'
import { type DelimiterCase, delimiterCase } from './delimiter-case.js'

namespace TypeTransforms {
  type test = Expect<
    Equal<
      DelimiterCase<WeirdTextUnion, '%'>,
      | 'some%Weird%cased%$*%String%1986%Foo%Bar%W%FOR%WUMBO'
      | 'wheres%the%leak%maam'
      | 'dont%distribute%unions'
    >
  >
}

describe('delimiterCase', () => {
  test('with no words', () => {
    const empty = delimiterCase('', '.')
    const whitespace = delimiterCase('   ', '.')
    const separators = delimiterCase('-_', '.')
    expect(empty).toEqual('')
    expect(whitespace).toEqual('')
    expect(separators).toEqual('')
    type test = Expect<
      Equal<[typeof empty, typeof whitespace, typeof separators], ['', '', '']>
    >
  })

  test('casing functions', () => {
    const expected =
      'some@Weird@cased@$*@String@1986@Foo@Bar@W@FOR@WUMBO' as const
    const result = delimiterCase(WEIRD_TEXT, '@')
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })
  test('with various separators', () => {
    const result = delimiterCase(SEPARATORS_TEXT, '.')
    const expected = 'one.two.three.four.five.six.seven.eight.nine.ten'
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })
  test('with whitespace separators', () => {
    const result = delimiterCase(WHITESPACE_TEXT, '.')
    const expected = 'hello.world.foo.bar'
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })
})
