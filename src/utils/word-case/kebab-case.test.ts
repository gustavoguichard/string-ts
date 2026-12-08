import {
  SEPARATORS_TEXT,
  WEIRD_TEXT,
  type WeirdTextUnion,
  WHITESPACE_TEXT,
} from '../../internal/fixtures.js'
import { type KebabCase, kebabCase } from './kebab-case.js'

namespace TypeTransforms {
  type test = Expect<
    Equal<
      KebabCase<WeirdTextUnion>,
      | 'some-weird-cased-$*-string-1986-foo-bar-w-for-wumbo'
      | 'wheres-the-leak-maam'
      | 'dont-distribute-unions'
    >
  >
}

describe('kebabCase', () => {
  test('with no words', () => {
    const empty = kebabCase('')
    const whitespace = kebabCase('   ')
    const separators = kebabCase('-_')
    expect(empty).toEqual('')
    expect(whitespace).toEqual('')
    expect(separators).toEqual('')
    type test = Expect<
      Equal<[typeof empty, typeof whitespace, typeof separators], ['', '', '']>
    >
  })

  test('casing functions', () => {
    const expected =
      'some-weird-cased-$*-string-1986-foo-bar-w-for-wumbo' as const
    const result = kebabCase(WEIRD_TEXT)
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })
  test('with various separators', () => {
    const result = kebabCase(SEPARATORS_TEXT)
    const expected = 'one-two-three-four-five-six-seven-eight-nine-ten'
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })
  test('with whitespace separators', () => {
    const result = kebabCase(WHITESPACE_TEXT)
    const expected = 'hello-world-foo-bar'
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>

    const newline = kebabCase('foo\nbar')
    expect(newline).toEqual('foo-bar')
    type test2 = Expect<Equal<typeof newline, 'foo-bar'>>
  })
})
