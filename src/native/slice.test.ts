import { type Slice, slice } from './slice.js'
import type { StartsWith } from './starts-with.js'

namespace TypeTests {
  type test1 = Expect<Equal<Slice<'some nice string', 5>, 'nice string'>>
  type test2 = Expect<Equal<Slice<'some nice string', 5, 9>, 'nice'>>
  type test3 = Expect<Equal<Slice<string, 5, 9>, string>>
  type test4 = Expect<Equal<Slice<Uppercase<string>, 5, 9>, string>>
  type test5 = Expect<Equal<Slice<'some nice string', number, 9>, string>>
  type test6 = Expect<Equal<Slice<'some nice string', 5, number>, string>>
  type test7 = Expect<Equal<Slice<'abcde', -3>, 'cde'>>
  type test8 = Expect<Equal<Slice<'abc', 10>, ''>>
  type test9 = Expect<Equal<Slice<'abc', 10, 12>, ''>>

  // Template literals
  type testTS1 = Expect<Equal<Slice<`abc${string}`, 1, 3>, 'bc'>>
  type testTS2 = Expect<Equal<Slice<`abcd${string}`, 1, 3>, 'bc'>>
  type testTS3 = Expect<Equal<Slice<`abc${string}xyz`, 0, 3>, 'abc'>>
  type testTS4 = Expect<Equal<Slice<`${string}abcd`, 1, 3>, string>>
  type testTS5 = Expect<Equal<Slice<`abc${string}`, 1>, `bc${string}`>>
  type testTS6 = Expect<Equal<Slice<`abc${string}`, -2>, string>>
  type testTS7 = Expect<Equal<Slice<`abc${string}`, 0, -1>, string>>
  type testTS8 = Expect<Equal<Slice<`${string}abc`, -2>, string>>

  type testNL1 = Expect<Equal<Slice<string, -2>, string>>
  type testNL2 = Expect<Equal<Slice<string, -3, -1>, string>>
  type testNL3 = Expect<Equal<Slice<Uppercase<string>, -2>, string>>

  type testNeg1 = Expect<Equal<Slice<'hello', -4>, 'ello'>>
  type testNeg2 = Expect<Equal<Slice<'hello', -5>, 'hello'>>
  type testNeg3 = Expect<Equal<Slice<'hello', -6>, 'hello'>>
  type testNeg4 = Expect<Equal<Slice<'hello', -5, -4>, 'h'>>
  type testNeg5 = Expect<Equal<Slice<'hello', 0, -9>, ''>>
  type testNeg6 = Expect<Equal<Slice<'hello', 0, -5>, ''>>
  type testNeg7 = Expect<Equal<Slice<'hello', 0, -4>, 'h'>>
  type testNeg8 = Expect<Equal<Slice<'hello', -9, 2>, 'he'>>
  type testNeg9 = Expect<Equal<Slice<'hello', -5, 5>, 'hello'>>
  type testNeg10 = Expect<Equal<Slice<'hello', -10, -10>, ''>>
  type testNeg11 = Expect<Equal<Slice<'', -1>, ''>>

  type testU1 = Expect<Equal<Slice<'ab' | 'abc', -1>, 'b' | 'c'>>
  type testU2 = Expect<Equal<Slice<'abcd' | 'xyz', -3, -1>, 'bc' | 'xy'>>
  type testU3 = Expect<Equal<Slice<'ab' | 'abc', -2>, 'ab' | 'bc'>>
  type testU4 = Expect<Equal<Slice<'ab' | 'abc', -3>, 'ab' | 'abc'>>
  type testU5 = Expect<Equal<Slice<'ab' | 'abc', 0, -1>, 'a' | 'ab'>>
  type testU6 = Expect<Equal<Slice<'ab' | 'abc', 0, -2>, '' | 'a'>>
  type testU7 = Expect<Equal<Slice<'hello' | `x${string}`, -2>, string>>

  type testI1 = Expect<Equal<Slice<'hello', 1 | 2>, 'ello' | 'llo'>>
  type testI2 = Expect<Equal<Slice<'hello', -1 | -2>, 'o' | 'lo'>>
  type testI3 = Expect<Equal<Slice<'hello', 0, -1 | -2>, 'hell' | 'hel'>>
  type testI4 = Expect<Equal<Slice<'hello', -1 | 2>, 'o' | 'llo'>>
  type testI5 = Expect<Equal<Slice<'hello', 1, -1 | 2>, 'ell' | 'e'>>
  type testI6 = Expect<Equal<Slice<'ab' | 'abc', 1 | 2>, 'b' | '' | 'bc' | 'c'>>
  type testI7 = Expect<Equal<Slice<'hello', -1 | -9>, 'o' | 'hello'>>
  type testI8 = Expect<Equal<Slice<'hello', 0, -1 | -9>, 'hell' | ''>>
  type testI9 = Expect<Equal<Slice<'hello', number>, string>>
  type testI10 = Expect<Equal<Slice<'hello', number, -1>, string>>
  type testI11 = Expect<Equal<Slice<'hello', -1, number>, string>>
  type testI12 = Expect<
    Equal<Slice<'hello', -9, 2 | undefined>, 'he' | 'hello'>
  >
  type testI13 = Expect<Equal<Slice<never, number>, never>>
}

namespace TemplateLiteralTests {
  type test1 = Expect<Equal<Slice<`abc${string}`, 3>, string>>
  type test2 = Expect<Equal<Slice<`abcdefgh${string}`, 8>, string>>
  type test3 = Expect<
    Equal<Slice<`abc${Uppercase<string>}`, 3>, Uppercase<string>>
  >
  type test4 = Expect<Equal<Slice<string>, string>>
  type test5 = Expect<Equal<Slice<string, 0>, string>>
  type test6 = Expect<Equal<Slice<Uppercase<string>>, Uppercase<string>>>
  type test7 = Expect<Equal<Slice<Capitalize<string>, 0>, Capitalize<string>>>
  type test8 = Expect<Equal<Slice<string, 0 | 1>, string>>

  type testU1 = Expect<Equal<Slice<'hello' | `x${string}`, 1>, string>>
  type testU2 = Expect<Equal<Slice<'ab' | `abc${string}`, 3>, string>>
  type testU3 = Expect<Equal<Slice<`ab${string}` | 'xyz', 2>, string>>
  type testU4 = Expect<Equal<Slice<`a${string}` | `bc${string}`, 1>, string>>

  type testKept1 = Expect<Equal<Slice<`abc${string}`, 0>, `abc${string}`>>
  type testKept2 = Expect<Equal<Slice<`abc${string}`, 2>, `c${string}`>>
  type testKept3 = Expect<Equal<Slice<`abc${string}`, 0, 3>, 'abc'>>
  type testKept4 = Expect<Equal<Slice<`abc${string}`, 3, 3>, ''>>
  type testKept5 = Expect<Equal<Slice<`abc${string}`, 4>, string>>

  type testSW1 = Expect<Equal<StartsWith<`abc${string}`, 'x', 3>, boolean>>
  type testSW2 = Expect<Equal<StartsWith<`abcdefgh${string}`, 'x', 8>, boolean>>
  type testSW3 = Expect<Equal<StartsWith<`abc${string}`, 'c', 2>, true>>
}

namespace LargeIndexTests {
  type test1 = Expect<Equal<Slice<'abc', 1000>, ''>>
  type test2 = Expect<Equal<Slice<'abc', -1000>, 'abc'>>
  type test3 = Expect<Equal<Slice<'abc', 1, 5000>, 'bc'>>
  type test4 = Expect<Equal<Slice<'abc', -5000, -1>, 'ab'>>
  type test5 = Expect<Equal<Slice<'abc', 0, -1000>, ''>>
  type test6 = Expect<Equal<Slice<'abc', 5000, 6000>, ''>>
  type test7 = Expect<Equal<Slice<'abc', -5000, 5000>, 'abc'>>
  type test8 = Expect<Equal<Slice<'', -1000>, ''>>
  type test9 = Expect<Equal<Slice<'abc', 123456789>, ''>>
  type test10 = Expect<Equal<Slice<'abc', -123456789, 2>, 'ab'>>

  type testExp1 = Expect<Equal<Slice<'abc', 1e21>, ''>>
  type testExp2 = Expect<Equal<Slice<'abc', -1e21>, 'abc'>>
  type testExp3 = Expect<Equal<Slice<'abc', 1e999>, ''>>
  type testExp4 = Expect<Equal<Slice<'abc', -1e999>, 'abc'>>
  type testExp5 = Expect<Equal<Slice<'abc', 0, 1e999>, 'abc'>>
  type testExp6 = Expect<Equal<Slice<'abc', 0, -1e999>, ''>>
  type testExp7 = Expect<Equal<Slice<'abc', -1e21, 1e21>, 'abc'>>

  type testU1 = Expect<Equal<Slice<'ab' | 'abc', -1000>, 'ab' | 'abc'>>
  type testU2 = Expect<Equal<Slice<'abc', 1 | 1000>, 'bc' | ''>>
  type testU3 = Expect<
    Equal<Slice<'ab' | 'abc', 0, -1 | 5000>, 'a' | 'ab' | 'abc'>
  >

  type testT1 = Expect<Equal<Slice<`abc${string}`, 1000>, string>>
  type testT2 = Expect<Equal<Slice<`abc${string}`, 0, 1000>, string>>
  type testT3 = Expect<Equal<Slice<`abc${string}`, -1000>, string>>
  type testT4 = Expect<Equal<Slice<string, 1000>, string>>
}

namespace FractionalIndexTests {
  type test1 = Expect<Equal<Slice<'abcde', 1.5>, 'bcde'>>
  type test2 = Expect<Equal<Slice<'abcde', -1.5>, 'e'>>
  type test3 = Expect<Equal<Slice<'abcde', 0.5>, 'abcde'>>
  type test4 = Expect<Equal<Slice<'abcde', -0.5>, 'abcde'>>
  type test5 = Expect<Equal<Slice<'abcde', 0, 2.5>, 'ab'>>
  type test6 = Expect<Equal<Slice<'abcde', 0, -0.5>, ''>>
  type test7 = Expect<Equal<Slice<'abcde', 1.5, -1.5>, 'bcd'>>
  type test8 = Expect<Equal<Slice<'abcde', 1e-7>, 'abcde'>>
  type test9 = Expect<Equal<Slice<'abcde', 0, -1e-7>, ''>>
  type test10 = Expect<Equal<Slice<'ab' | 'abc', -1.5>, 'b' | 'c'>>

  type testT1 = Expect<Equal<Slice<`abc${string}`, 1.5>, `bc${string}`>>
  type testT2 = Expect<Equal<Slice<`abc${string}`, 0, 2.5>, 'ab'>>
  type testT3 = Expect<Equal<Slice<`abc${string}`, -1.5>, string>>
}

namespace BrandedIndexTests {
  type Index = number & { __brand: 'i' }
  type test1 = Expect<Equal<Slice<'abc', Index>, string>>
  type test2 = Expect<Equal<Slice<'abc', 0, Index>, string>>
  type test3 = Expect<Equal<Slice<'abc', Index, 2>, string>>
  type test4 = Expect<Equal<Slice<'ab' | 'abc', Index>, string>>
  type test5 = Expect<Equal<Slice<'abc', -1, Index>, string>>

  type testLong1 = Expect<Equal<Slice<Text60, Index>, string>>
  type testLong2 = Expect<Equal<Slice<Text60, Index, Index>, string>>
  type testLong3 = Expect<Equal<Slice<Text60, 2, Index>, string>>
  type testLong4 = Expect<Equal<Slice<Text60, Index, 2>, string>>
  type testLong5 = Expect<Equal<Slice<Text60, -2, Index>, string>>
  type testLong6 = Expect<Equal<Slice<Text300, Index>, string>>
  type testLong7 = Expect<Equal<Slice<Text300, -2, Index>, string>>
  type testLong8 = Expect<Equal<Slice<Text300 | Text60, Index>, string>>

  type OptionalBrand = number & { __brand?: 'i' }
  type testOptional1 = Expect<Equal<Slice<'abc', OptionalBrand>, string>>
  type testOptional2 = Expect<Equal<Slice<'abc', 1, OptionalBrand>, string>>
  type testOptional3 = Expect<Equal<Slice<'abc', OptionalBrand, -1>, string>>
}

enum Offset {
  Zero,
  One,
  Two,
}
enum NegativeOffset {
  MinusOne = -1,
}
enum FractionalOffset {
  Half = 0.5,
  OneAndHalf = 1.5,
}
declare enum ComputedOffset {
  Length,
}

namespace EnumIndexTests {
  type test1 = Expect<Equal<Slice<'abc', Offset.One>, 'bc'>>
  type test2 = Expect<Equal<Slice<'abc', 0, Offset.Two>, 'ab'>>
  type test3 = Expect<Equal<Slice<'abc', Offset.One, Offset.Two>, 'b'>>
  type test4 = Expect<Equal<Slice<'abc', NegativeOffset.MinusOne>, 'c'>>
  type test5 = Expect<Equal<Slice<'abc', 0, NegativeOffset.MinusOne>, 'ab'>>
  type test6 = Expect<Equal<Slice<'abc', FractionalOffset.OneAndHalf>, 'bc'>>
  type test7 = Expect<Equal<Slice<'abc', 0, FractionalOffset.Half>, ''>>
  type test9 = Expect<Equal<Slice<'abc', Offset>, 'abc' | 'bc' | 'c'>>
  type test10 = Expect<Equal<Slice<'abc', Offset.One | 3>, 'bc' | ''>>
  type test11 = Expect<
    Equal<Slice<'ab' | 'abc', NegativeOffset.MinusOne>, 'b' | 'c'>
  >
  type test12 = Expect<Equal<Slice<'abc', ComputedOffset.Length>, string>>
  type test13 = Expect<Equal<Slice<'abc', 0, ComputedOffset.Length>, string>>
}

namespace AnyTests {
  type test1 = Expect<Equal<Slice<any>, string>>
  type test2 = Expect<Equal<Slice<any, 0>, string>>
  type test3 = Expect<Equal<Slice<any, 2>, string>>
  type test4 = Expect<Equal<Slice<any, -6>, string>>
  type test5 = Expect<Equal<Slice<any, 0 | 3>, string>>
  type test6 = Expect<Equal<Slice<any, 1, 3>, string>>
  type test7 = Expect<Equal<Slice<never>, never>>
}

describe('slice', () => {
  const str = 'The quick brown fox jumps over the lazy dog.'
  test('should slice a string from a startIndex position', () => {
    const result = slice(str, 31)
    expect(result).toEqual('the lazy dog.')
    type test = Expect<Equal<typeof result, 'the lazy dog.'>>
  })

  test('should slice a string from a startIndex to an endIndex position', () => {
    const result = slice(str, 4, 19)
    expect(result).toEqual('quick brown fox')
    type test = Expect<Equal<typeof result, 'quick brown fox'>>
  })

  test('should slice a string from the end with a negative startIndex', () => {
    const result = slice(str, -4)
    expect(result).toEqual('dog.')
    type test = Expect<Equal<typeof result, 'dog.'>>
  })

  test('should allow a negative endIndex', () => {
    const result = slice(str, 0, -5)
    expect(result).toEqual('The quick brown fox jumps over the lazy')
    type test = Expect<
      Equal<typeof result, 'The quick brown fox jumps over the lazy'>
    >
  })

  test('should slice a string from the end with a negative startIndex to a negative endIndex', () => {
    const result = slice(str, -9, -5)
    expect(result).toEqual('lazy')
    type test = Expect<Equal<typeof result, 'lazy'>>
  })

  test('should return an empty string if endIndex is lower than startIndex', () => {
    const result = slice(str, -9, -10)
    expect(result).toEqual('')
    type test = Expect<Equal<typeof result, ''>>

    const result2 = slice(str, 9, 1)
    expect(result2).toEqual('')
    type test2 = Expect<Equal<typeof result2, ''>>
  })

  test('should clamp a negative startIndex at or past -length to 0', () => {
    const result = slice('hello', -5)
    expect(result).toEqual('hello')
    type test = Expect<Equal<typeof result, 'hello'>>

    const result2 = slice('hello', -6)
    expect(result2).toEqual('hello')
    type test2 = Expect<Equal<typeof result2, 'hello'>>

    const result3 = slice('hello', -5, -4)
    expect(result3).toEqual('h')
    type test3 = Expect<Equal<typeof result3, 'h'>>
  })

  test('should clamp a negative endIndex at or past -length to 0', () => {
    const result = slice('hello', 0, -9)
    expect(result).toEqual('')
    type test = Expect<Equal<typeof result, ''>>

    const result2 = slice('hello', 0, -5)
    expect(result2).toEqual('')
    type test2 = Expect<Equal<typeof result2, ''>>
  })

  test('should clamp negative indices per member of a union', () => {
    const values = ['ab', 'abc'] as const
    const result = values.map((value) => slice(value, -3))
    expect(result).toEqual(['ab', 'abc'])
    type test = Expect<Equal<typeof result, ('ab' | 'abc')[]>>

    const result2 = values.map((value) => slice(value, -2))
    expect(result2).toEqual(['ab', 'bc'])
    type test2 = Expect<Equal<typeof result2, ('ab' | 'bc')[]>>

    const result3 = (['abcd', 'xyz'] as const).map((value) =>
      slice(value, -3, -1)
    )
    expect(result3).toEqual(['bc', 'xy'])
    type test3 = Expect<Equal<typeof result3, ('bc' | 'xy')[]>>
  })

  test('should accept indices of any size', () => {
    const result = slice('abc', 1000)
    expect(result).toEqual('')
    type test = Expect<Equal<typeof result, ''>>

    const result2 = slice('abc', -1000)
    expect(result2).toEqual('abc')
    type test2 = Expect<Equal<typeof result2, 'abc'>>

    const result3 = slice('abc', 1, 5000)
    expect(result3).toEqual('bc')
    type test3 = Expect<Equal<typeof result3, 'bc'>>

    const result4 = slice('abc', -5000, -1)
    expect(result4).toEqual('ab')
    type test4 = Expect<Equal<typeof result4, 'ab'>>

    const result5 = slice('abc', 0, Number.POSITIVE_INFINITY as 1e999)
    expect(result5).toEqual('abc')
    type test5 = Expect<Equal<typeof result5, 'abc'>>

    const result6 = slice('abc', -1e21)
    expect(result6).toEqual('abc')
    type test6 = Expect<Equal<typeof result6, 'abc'>>
  })

  test('should not guess a literal for a branded number index', () => {
    const index = 1 as number & { __brand: 'i' }
    const result = slice('abc', index)
    expect(result).toEqual('bc')
    type test = Expect<Equal<typeof result, string>>

    const result2 = slice('abc', 0, index)
    expect(result2).toEqual('a')
    type test2 = Expect<Equal<typeof result2, string>>
  })

  test('should not guess a literal for a number with an optional brand', () => {
    const index = 1 as number & { __brand?: 'i' }
    const result = slice('abc', index)
    expect(result).toEqual('bc')
    type test = Expect<Equal<typeof result, string>>

    const result2 = slice('abc', 0, index)
    expect(result2).toEqual('a')
    type test2 = Expect<Equal<typeof result2, string>>
  })

  test('should resolve a numeric enum member as its value', () => {
    const result = slice('abc', Offset.One, Offset.Two)
    expect(result).toEqual('b')
    type test = Expect<Equal<typeof result, 'b'>>

    const result2 = slice('abc', NegativeOffset.MinusOne)
    expect(result2).toEqual('c')
    type test2 = Expect<Equal<typeof result2, 'c'>>
  })

  test('should truncate non-integer indices toward zero', () => {
    const result = slice('abcde', 1.5)
    expect(result).toEqual('bcde')
    type test = Expect<Equal<typeof result, 'bcde'>>

    const result2 = slice('abcde', -1.5)
    expect(result2).toEqual('e')
    type test2 = Expect<Equal<typeof result2, 'e'>>

    const result3 = slice('abcde', -0.5)
    expect(result3).toEqual('abcde')
    type test3 = Expect<Equal<typeof result3, 'abcde'>>

    const result4 = slice('abcde', 0.5, 2.5)
    expect(result4).toEqual('ab')
    type test4 = Expect<Equal<typeof result4, 'ab'>>
  })

  test('should keep the rest of a template literal open when slicing at its hole', () => {
    const value = 'abcxyz' as `abc${string}`
    const result = slice(value, 3)
    expect(result).toEqual('xyz')
    type test = Expect<Equal<typeof result, string>>

    const result2 = slice(value, 1)
    expect(result2).toEqual('bcxyz')
    type test2 = Expect<Equal<typeof result2, `bc${string}`>>

    const result3 = slice(value, 0, 3)
    expect(result3).toEqual('abc')
    type test3 = Expect<Equal<typeof result3, 'abc'>>
  })

  test('should return the whole non-literal string when slicing from 0', () => {
    const value: string = 'hello'
    const result = slice(value)
    expect(result).toEqual('hello')
    type test = Expect<Equal<typeof result, string>>

    const upper = 'HELLO' as Uppercase<string>
    const result2 = slice(upper, 0)
    expect(result2).toEqual('HELLO')
    type test2 = Expect<Equal<typeof result2, Uppercase<string>>>
  })
})

type Ten = 'abcdefghij'
type Text60 = `${Ten}${Ten}${Ten}${Ten}${Ten}${Ten}`
type Text300 = `${Text60}${Text60}${Text60}${Text60}${Text60}`

namespace NumberIndexTests {
  type test1 = Expect<Equal<Slice<Text60, number>, string>>
  type test2 = Expect<Equal<Slice<Text60, number, number>, string>>
  type test3 = Expect<Equal<Slice<Text60, 2, number>, string>>
  type test4 = Expect<Equal<Slice<Text60, number, 2>, string>>
  type test5 = Expect<Equal<Slice<Text60, -2, number>, string>>
  type test6 = Expect<Equal<Slice<Text60 | 'abc', number>, string>>

  type test7 = Expect<Equal<Slice<Text300, number>, string>>
  type test8 = Expect<Equal<Slice<Text300, number, number>, string>>
  type test9 = Expect<Equal<Slice<Text300, 2, number>, string>>
  type test10 = Expect<Equal<Slice<Text300, number, 2>, string>>
  type test11 = Expect<Equal<Slice<Text300, -2, number>, string>>
  type test12 = Expect<Equal<Slice<Text300 | Text60, number>, string>>
}

describe('slice with a non-literal number index', () => {
  const index = 2 as number

  test('should return a string for a long literal text', () => {
    const text = 'abcdefghij'.repeat(6) as Text60
    const result = slice(text, index)
    expect(result).toHaveLength(58)
    type test = Expect<Equal<typeof result, string>>

    const result2 = slice(text, index, index)
    expect(result2).toEqual('')
    type test2 = Expect<Equal<typeof result2, string>>

    const result3 = slice(text, 2, index)
    expect(result3).toEqual('')
    type test3 = Expect<Equal<typeof result3, string>>

    const result4 = slice(text, index, 4)
    expect(result4).toEqual('cd')
    type test4 = Expect<Equal<typeof result4, string>>
  })

  test('should return a string for a much longer literal text', () => {
    const text = 'abcdefghij'.repeat(30) as Text300
    const result = slice(text, index)
    expect(result).toHaveLength(298)
    type test = Expect<Equal<typeof result, string>>

    const result2 = slice(text, index, index)
    expect(result2).toEqual('')
    type test2 = Expect<Equal<typeof result2, string>>

    const result3 = slice(text, 2, index)
    expect(result3).toEqual('')
    type test3 = Expect<Equal<typeof result3, string>>

    const result4 = slice(text, index, 4)
    expect(result4).toEqual('cd')
    type test4 = Expect<Equal<typeof result4, string>>
  })

  test('should return a string for a union of long literal texts', () => {
    const text = 'abcdefghij'.repeat(30) as Text60 | Text300
    const result = slice(text, index)
    expect(result).toHaveLength(298)
    type test = Expect<Equal<typeof result, string>>
  })

  test('should return a string for a branded number index on a long literal text', () => {
    const text = 'abcdefghij'.repeat(30) as Text300
    const branded = 2 as number & { __brand: 'Index' }
    const result = slice(text, branded)
    expect(result).toHaveLength(298)
    type test = Expect<Equal<typeof result, string>>

    const result2 = slice(text, -2, branded)
    expect(result2).toEqual('')
    type test2 = Expect<Equal<typeof result2, string>>
  })
})
