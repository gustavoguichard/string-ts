import { type CharAt, charAt } from './char-at.js'

namespace TypeTests {
  type test1 = Expect<Equal<CharAt<'some nice string', 5>, 'n'>>
  type test2 = Expect<Equal<CharAt<string, 5>, string>>
  type test3 = Expect<Equal<CharAt<Uppercase<string>, 5>, string>>
  type test4 = Expect<Equal<CharAt<'some nice string', number>, string>>
  type test5 = Expect<Equal<CharAt<'some nice string', 100>, ''>>
  type test6 = Expect<Equal<CharAt<'abc', 3>, ''>>
  type test7 = Expect<Equal<CharAt<'abc', 2>, 'c'>>
  type test8 = Expect<Equal<CharAt<'abc', 0>, 'a'>>
  type test9 = Expect<Equal<CharAt<'', 0>, ''>>
  type test10 = Expect<Equal<CharAt<'', 5>, ''>>
  type test11 = Expect<Equal<CharAt<string | 'abc', 1>, string>>
  type test12 = Expect<Equal<CharAt<'abc', 1 | number>, string>>
}

namespace NegativeIndexTests {
  type test1 = Expect<Equal<CharAt<'abc', -1>, ''>>
  type test2 = Expect<Equal<CharAt<'abc', -3>, ''>>
  type test3 = Expect<Equal<CharAt<'abc', -10>, ''>>
  type test4 = Expect<Equal<CharAt<'', -1>, ''>>
}

namespace UnionTests {
  type test1 = Expect<Equal<CharAt<'a' | 'abc', 2>, '' | 'c'>>
  type test2 = Expect<Equal<CharAt<'' | 'ab', 1>, '' | 'b'>>
  type test3 = Expect<Equal<CharAt<'hello' | 'hi', 4>, 'o' | ''>>
  type test4 = Expect<Equal<CharAt<'hello' | 'hi', -1>, ''>>
  type test5 = Expect<Equal<CharAt<'abc', 0 | 5>, 'a' | ''>>
  type test6 = Expect<Equal<CharAt<'abc', -1 | 1>, '' | 'b'>>
  type test7 = Expect<Equal<CharAt<'abc', 0 | 1 | 2>, 'a' | 'b' | 'c'>>
  type test8 = Expect<Equal<CharAt<'ab' | 'xyz', 1 | 2>, 'b' | '' | 'y' | 'z'>>
}

namespace NonIntegerIndexTests {
  type test1 = Expect<Equal<CharAt<'abc', 1.5>, 'b'>>
  type test2 = Expect<Equal<CharAt<'abc', 2.9>, 'c'>>
  type test3 = Expect<Equal<CharAt<'abc', 3.5>, ''>>
  type test4 = Expect<Equal<CharAt<'abc', 0.5>, 'a'>>
  type test5 = Expect<Equal<CharAt<'abc', -0.5>, 'a'>>
  type test6 = Expect<Equal<CharAt<'abc', -1.5>, ''>>
  type test7 = Expect<Equal<CharAt<'abc', 1e-7>, 'a'>>
  type test8 = Expect<Equal<CharAt<'abc', -1e-7>, 'a'>>
  type test9 = Expect<Equal<CharAt<'abc', 1e21>, ''>>
  type test10 = Expect<Equal<CharAt<'abc', -1e21>, ''>>
  type test11 = Expect<Equal<CharAt<'', 0.5>, ''>>
}

namespace BrandedIndexTests {
  type Index = number & { __brand: 'Index' }
  type test1 = Expect<Equal<CharAt<'abc', Index>, string>>
  type test2 = Expect<Equal<CharAt<'a' | 'abc', Index>, string>>
  type test3 = Expect<Equal<CharAt<'abc', Index | 1>, string>>
}

namespace HugeIndexTests {
  type Long = 'abcdefghijabcdefghijabcdefghijabcdefghijabcdefghij'
  type test1 = Expect<Equal<CharAt<Long, 1e21>, ''>>
  type test2 = Expect<Equal<CharAt<Long, 1e999>, ''>>
  type test3 = Expect<Equal<CharAt<Long, -1e999>, ''>>
  type test4 = Expect<Equal<CharAt<'abc', 1e999 | 1>, '' | 'b'>>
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
  OneAndHalf = 1.5,
}
declare enum ComputedOffset {
  Length,
}

namespace EnumIndexTests {
  type test1 = Expect<Equal<CharAt<'abc', Offset.One>, 'b'>>
  type test2 = Expect<Equal<CharAt<'abc', Offset>, 'a' | 'b' | 'c'>>
  type test3 = Expect<Equal<CharAt<'abc', NegativeOffset.MinusOne>, ''>>
  type test4 = Expect<Equal<CharAt<'abc', FractionalOffset.OneAndHalf>, 'b'>>
  type test6 = Expect<Equal<CharAt<'abc', Offset.One | 5>, 'b' | ''>>
  type test7 = Expect<Equal<CharAt<'ab' | 'abc', Offset.Two>, '' | 'c'>>
  type test8 = Expect<Equal<CharAt<'abc', ComputedOffset.Length>, string>>
}

describe('charAt', () => {
  test('should get the character of a string at the given index in both type and runtime level', () => {
    const data = 'some nice string'
    const result = charAt(data, 5)
    expect(result).toEqual('n')
    type test = Expect<Equal<typeof result, 'n'>>
  })

  test('should return an empty string for an index at or after the length', () => {
    const data = 'some nice string'
    const atLength = charAt(data, 16)
    expect(atLength).toEqual('')
    type test1 = Expect<Equal<typeof atLength, ''>>

    const afterLength = charAt(data, 100)
    expect(afterLength).toEqual('')
    type test2 = Expect<Equal<typeof afterLength, ''>>
  })

  test('should return an empty string for a negative index', () => {
    const result = charAt('some nice string', -1)
    expect(result).toEqual('')
    type test = Expect<Equal<typeof result, ''>>
  })

  test('should return an empty string for an empty string', () => {
    const result = charAt('', 0)
    expect(result).toEqual('')
    type test = Expect<Equal<typeof result, ''>>
  })

  test('should truncate a non-integer index', () => {
    const data = 'some nice string'
    const result = charAt(data, 5.7)
    expect(result).toEqual('n')
    type test1 = Expect<Equal<typeof result, 'n'>>

    const negative = charAt(data, -0.5)
    expect(negative).toEqual('s')
    type test2 = Expect<Equal<typeof negative, 's'>>
  })

  test('should resolve each member of a union of strings and of indices', () => {
    const strings = ['a', 'abc'] as const
    const indices = [-1, 0, 2, 5] as const
    const results: string[] = []
    for (const str of strings) {
      for (const index of indices) {
        const result = charAt(str, index)
        expect(result).toEqual(str.charAt(index))
        results.push(result)
        type test = Expect<Equal<typeof result, '' | 'a' | 'c'>>
      }
    }
    expect(new Set(results)).toEqual(new Set(['', 'a', 'c']))
  })

  test('should return an empty string for a huge index on a long string', () => {
    const data = 'abcdefghijabcdefghijabcdefghijabcdefghijabcdefghij'
    const huge = charAt(data, 1e21)
    expect(huge).toEqual('')
    type test1 = Expect<Equal<typeof huge, ''>>

    const infinite = charAt(data, Infinity as 1e999)
    expect(infinite).toEqual('')
    type test2 = Expect<Equal<typeof infinite, ''>>
  })

  test('should return a string for a branded index', () => {
    type Index = number & { __brand: 'Index' }
    const index = 5 as Index
    const result = charAt('abc', index)
    expect(result).toEqual('')
    type test = Expect<Equal<typeof result, string>>
  })

  test('should resolve a numeric enum member as its value', () => {
    const result = charAt('abc', Offset.Two)
    expect(result).toEqual('c')
    type test = Expect<Equal<typeof result, 'c'>>
  })
})
