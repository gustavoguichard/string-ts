import { type Truncate, truncate } from '../utils/truncate.js'
import { type CharAt, charAt } from './char-at.js'
import { type EndsWith, endsWith } from './ends-with.js'
import { type Length, length } from './length.js'
import { type Slice, slice } from './slice.js'

namespace TypeTests {
  type test1 = Expect<Equal<Length<'some nice string'>, 16>>
  type test2 = Expect<Equal<Length<Uppercase<string>>, number>>
  type test3 = Expect<Equal<Length<string>, number>>
}

namespace LongLiteralTests {
  type Text60 = 'the quick brown fox jumps over the lazy dog and then sleeps.'
  type Text125 =
    'a long sentence keeps its literal type: every word, every comma, and every character stays exact, even past one hundred chars'
  type Ten = 'abcdefghij'
  type Hundred = `${Ten}${Ten}${Ten}${Ten}${Ten}${Ten}${Ten}${Ten}${Ten}${Ten}`
  type Text300 = `${Hundred}${Hundred}${Hundred}`

  type test1 = Expect<Equal<Length<Text60>, 60>>
  type test2 = Expect<Equal<Length<Text125>, 125>>
  type test3 = Expect<Equal<Length<Text300>, 300>>
  type test4 = Expect<Equal<Length<Text60 | Text125>, 60 | 125>>

  type test5 = Expect<Equal<Truncate<Text60, 20>, 'the quick brown f...'>>
  type test6 = Expect<
    Equal<
      Truncate<Text125, 50>,
      'a long sentence keeps its literal type: every w...'
    >
  >
  type test7 = Expect<Equal<Truncate<Text125, 125>, Text125>>

  type test8 = Expect<Equal<CharAt<Text60, 59>, '.'>>
  type test9 = Expect<Equal<CharAt<Text125, 100>, 'e'>>
  type test10 = Expect<Equal<CharAt<Text125, 124>, 's'>>

  type test11 = Expect<Equal<EndsWith<Text60, 'sleeps', 59>, true>>
  type test12 = Expect<Equal<EndsWith<Text60, 'zzz', 59>, false>>
  type test13 = Expect<Equal<EndsWith<Text125, 'char', 124>, true>>
  type test14 = Expect<Equal<EndsWith<Text125, 'chars', 124>, false>>
  type test15 = Expect<Equal<EndsWith<Text125, 'chars', 125>, true>>

  type test16 = Expect<Equal<Slice<Text60, -7>, 'sleeps.'>>
  type test17 = Expect<Equal<Slice<Text125, -11, -6>, 'ndred'>>
  type test18 = Expect<
    Equal<Slice<Text125, 0, -100>, 'a long sentence keeps its'>
  >
}

describe('length', () => {
  test('should return the lenght of a string at both type level and runtime level', () => {
    const data = 'some nice string'
    const result = length(data)
    expect(result).toEqual(16)
    type test = Expect<Equal<typeof result, 16>>
  })

  test('should measure literals longer than 45 characters', () => {
    const data = 'the quick brown fox jumps over the lazy dog and then sleeps.'
    const result = length(data)
    expect(result).toEqual(data.length)
    expect(result).toEqual(60)
    type test1 = Expect<Equal<typeof result, 60>>

    const ten = 'abcdefghij'
    const hundred =
      `${ten}${ten}${ten}${ten}${ten}${ten}${ten}${ten}${ten}${ten}` as const
    const text = `${hundred}${hundred}${hundred}` as const
    const long = length(text)
    expect(long).toEqual(text.length)
    expect(long).toEqual(300)
    type test2 = Expect<Equal<typeof long, 300>>
  })

  test('should keep the types built on length exact for long literals', () => {
    const short = 'the quick brown fox jumps over the lazy dog and then sleeps.'
    const data =
      'a long sentence keeps its literal type: every word, every comma, and every character stays exact, even past one hundred chars'

    const truncated = truncate(data, 50)
    expect(truncated).toEqual(
      'a long sentence keeps its literal type: every w...'
    )
    type test1 = Expect<
      Equal<
        typeof truncated,
        'a long sentence keeps its literal type: every w...'
      >
    >

    const char = charAt(data, 100)
    expect(char).toEqual(data.charAt(100))
    expect(char).toEqual('e')
    type test2 = Expect<Equal<typeof char, 'e'>>

    const endsAtPosition = endsWith(short, 'zzz', 59)
    expect(endsAtPosition).toEqual(short.endsWith('zzz', 59))
    expect(endsAtPosition).toEqual(false)
    type test3 = Expect<Equal<typeof endsAtPosition, false>>

    const ends = endsWith(data, 'chars')
    expect(ends).toEqual(data.endsWith('chars'))
    expect(ends).toEqual(true)
    type test4 = Expect<Equal<typeof ends, true>>

    const sliced = slice(data, -11, -6)
    expect(sliced).toEqual(data.slice(-11, -6))
    expect(sliced).toEqual('ndred')
    type test5 = Expect<Equal<typeof sliced, 'ndred'>>
  })
})
