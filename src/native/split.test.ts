import { type Split, split } from './split.js'

namespace TypeTests {
  type test1 = Expect<
    Equal<Split<'some nice string', ' '>, ['some', 'nice', 'string']>
  >
  type test2 = Expect<Equal<Split<string, ' '>, string[]>>
  type test3 = Expect<Equal<Split<Uppercase<string>, ' '>, string[]>>
  type test4 = Expect<Equal<Split<'some nice string', string>, string[]>>
  type test5 = Expect<Equal<Split<'a-b' | 'c-d', '-'>, ['a', 'b'] | ['c', 'd']>>
  type test6 = Expect<Equal<Split<'a,b,', ','>, ['a', 'b', '']>>
  type test7 = Expect<Equal<Split<'a', 'a'>, ['', '']>>
  type test8 = Expect<Equal<Split<',a', ','>, ['', 'a']>>
  type test9 = Expect<Equal<Split<',', ','>, ['', '']>>
  type test10 = Expect<Equal<Split<'', ','>, ['']>>
  type test11 = Expect<Equal<Split<'', ''>, []>>
  type test12 = Expect<Equal<Split<'abc', ''>, ['a', 'b', 'c']>>
  type test13 = Expect<Equal<Split<'abc'>, ['a', 'b', 'c']>>
  type test14 = Expect<Equal<Split<'a,b' | 'c,', ','>, ['a', 'b'] | ['c', '']>>
  type test15 = Expect<Equal<Split<'a,b', ',' | '-'>, ['a', 'b'] | ['a,b']>>
  type test16 = Expect<Equal<Split<string, ','>, string[]>>
  type test17 = Expect<Equal<Split<'a,b,', string>, string[]>>
  type test18 = Expect<
    Equal<Split<'a,b,', ',' | '-'>, ['a', 'b', ''] | ['a,b,']>
  >
  type test19 = Expect<
    Equal<Split<'a,b', '' | ','>, ['a', ',', 'b'] | ['a', 'b']>
  >
  type test20 = Expect<Equal<Split<'', '' | ','>, [] | ['']>>
  type test21 = Expect<
    Equal<
      Split<'a,b' | 'c-d', ',' | '-'>,
      ['a', 'b'] | ['a,b'] | ['c-d'] | ['c', 'd']
    >
  >
  type test22 = Expect<Equal<Split<'a,b', string | ','>, string[]>>
  type test23 = Expect<Equal<Split<'a--b--', '--'>, ['a', 'b', '']>>
  type test24 = Expect<Equal<Split<'a,,b', ','>, ['a', '', 'b']>>
  type test25 = Expect<Equal<Split<'aaa', 'aa'>, ['', 'a']>>
  type test26 = Expect<
    Equal<Split<'a--b', '-' | '--'>, ['a', '', 'b'] | ['a', 'b']>
  >
  type test27 = Expect<Equal<Split<'a', 'ab'>, ['a']>>
}

describe('split', () => {
  test('should split a string by a delimiter into an array of substrings', () => {
    const data = 'some nice string'
    const result = split(data, ' ')
    expect(result).toEqual(['some', 'nice', 'string'])
    type test = Expect<Equal<typeof result, ['some', 'nice', 'string']>>
  })

  test('should no add extra characters when splitting by empty string', () => {
    const data = 'hello'
    const result = split(data, '')
    expect(result).toEqual(['h', 'e', 'l', 'l', 'o'])
    type test = Expect<Equal<typeof result, ['h', 'e', 'l', 'l', 'o']>>

    const result2 = split('', '')
    expect(result2).toEqual([])
    type test2 = Expect<Equal<typeof result2, []>>
  })

  test('should keep the empty strings at the edges of a delimiter', () => {
    const trailing = split('a,b,', ',')
    expect(trailing).toEqual('a,b,'.split(','))
    expect(trailing).toEqual(['a', 'b', ''])
    type test1 = Expect<Equal<typeof trailing, ['a', 'b', '']>>

    const whole = split('a', 'a')
    expect(whole).toEqual('a'.split('a'))
    expect(whole).toEqual(['', ''])
    type test2 = Expect<Equal<typeof whole, ['', '']>>

    const leading = split(',a', ',')
    expect(leading).toEqual(',a'.split(','))
    expect(leading).toEqual(['', 'a'])
    type test3 = Expect<Equal<typeof leading, ['', 'a']>>

    const onlyDelimiter = split(',', ',')
    expect(onlyDelimiter).toEqual(','.split(','))
    expect(onlyDelimiter).toEqual(['', ''])
    type test4 = Expect<Equal<typeof onlyDelimiter, ['', '']>>
  })

  test('should match the native result for empty strings', () => {
    const byDelimiter = split('', ',')
    expect(byDelimiter).toEqual(''.split(','))
    expect(byDelimiter).toEqual([''])
    type test1 = Expect<Equal<typeof byDelimiter, ['']>>

    const byEmpty = split('', '')
    expect(byEmpty).toEqual(''.split(''))
    expect(byEmpty).toEqual([])
    type test2 = Expect<Equal<typeof byEmpty, []>>
  })

  test('should not add a trailing empty string when splitting by empty string', () => {
    const result = split('abc', '')
    expect(result).toEqual('abc'.split(''))
    expect(result).toEqual(['a', 'b', 'c'])
    type test1 = Expect<Equal<typeof result, ['a', 'b', 'c']>>

    const defaulted = split('abc')
    expect(defaulted).toEqual(['a', 'b', 'c'])
    type test2 = Expect<Equal<typeof defaulted, ['a', 'b', 'c']>>
  })

  test('should split each member of a union on its own', () => {
    const data = 'c,' as 'a,b' | 'c,'
    const result = split(data, ',')
    expect(result).toEqual('c,'.split(','))
    expect(result).toEqual(['c', ''])
    type test = Expect<Equal<typeof result, ['a', 'b'] | ['c', '']>>
  })

  test('should split by each member of a union delimiter on its own', () => {
    const expectNativeMembers = (
      sentences: string[],
      delimiters: string[],
      members: string[][]
    ) => {
      for (const sentence of sentences) {
        for (const delimiter of delimiters) {
          const native = sentence.split(delimiter)
          expect(split(sentence, delimiter)).toEqual(native)
          expect(members).toContainEqual(native)
        }
      }
    }

    expectNativeMembers(['a,b'], [',', '-'], [['a', 'b'], ['a,b']])
    expectNativeMembers(['a,b,'], [',', '-'], [['a', 'b', ''], ['a,b,']])
    expectNativeMembers(
      ['a,b'],
      ['', ','],
      [
        ['a', ',', 'b'],
        ['a', 'b'],
      ]
    )
    expectNativeMembers([''], ['', ','], [[], ['']])
    expectNativeMembers(
      ['a--b'],
      ['-', '--'],
      [
        ['a', '', 'b'],
        ['a', 'b'],
      ]
    )
    expectNativeMembers(['a--b--'], ['--'], [['a', 'b', '']])
    expectNativeMembers(['a,,b'], [','], [['a', '', 'b']])
    expectNativeMembers(['aaa'], ['aa'], [['', 'a']])
    expectNativeMembers(['a'], ['ab'], [['a']])
    expectNativeMembers(
      ['a,b', 'c-d'],
      [',', '-'],
      [['a', 'b'], ['a,b'], ['c-d'], ['c', 'd']]
    )

    const sentence = 'c-d' as 'a,b' | 'c-d'
    const delimiter = '-' as ',' | '-'
    const result = split(sentence, delimiter)
    expect(result).toEqual('c-d'.split('-'))
    expect(result).toEqual(['c', 'd'])
    type test = Expect<
      Equal<typeof result, ['a', 'b'] | ['a,b'] | ['c-d'] | ['c', 'd']>
    >
  })
})
