import { type Repeat, repeat } from './repeat.js'

namespace TypeTests {
  type test1 = Expect<Equal<Repeat<' ', 3>, '   '>>
  type test2 = Expect<Equal<Repeat<string, 3>, string>>
  type test3 = Expect<Equal<Repeat<Uppercase<string>, 3>, string>>
  type test4 = Expect<Equal<Repeat<' ', number>, string>>
  type test5 = Expect<Equal<Repeat<'a' | 'b', 2>, 'aa' | 'bb'>>
  type test6 = Expect<Equal<Repeat<'═', 80>, string>>
  type test7 = Expect<Equal<Repeat<'a', 100>, string>>
  type test8 = Expect<Equal<Repeat<'a', 10>, 'aaaaaaaaaa'>>
  type test9 = Expect<
    Equal<Repeat<'a', 45>, 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa'>
  >
  type test10 = Expect<Equal<Repeat<'a', 46>, string>>
}

enum Count {
  Zero,
  One,
  Two,
}
enum NegativeCount {
  MinusOne = -1,
}
declare enum ComputedCount {
  Three,
}

namespace EnumCountTests {
  type test1 = Expect<Equal<Repeat<'ab', Count.Two>, 'abab'>>
  type test2 = Expect<Equal<Repeat<'ab', Count.Zero>, ''>>
  type test3 = Expect<Equal<Repeat<'ab', Count>, '' | 'ab' | 'abab'>>
  type test4 = Expect<Equal<Repeat<'ab', NegativeCount.MinusOne>, never>>
  type test6 = Expect<Equal<Repeat<'ab', Count.One | 3>, 'ab' | 'ababab'>>
  type test7 = Expect<Equal<Repeat<'ab', ComputedCount.Three>, string>>
}

namespace BrandedCountTests {
  type Times = number & { __brand: 'Times' }
  type test1 = Expect<Equal<Repeat<'ab', Times>, string>>
  type test2 = Expect<Equal<Repeat<'ab', Times | 2>, string>>
  type test3 = Expect<Equal<Repeat<'ab', 2 & { __brand: 'Times' }>, string>>
}

describe('repeat', () => {
  test('should repeat the string by a given number of times', () => {
    const data = 'abc'
    const result = repeat(data, 3)
    expect(result).toEqual('abcabcabc')
    type test = Expect<Equal<typeof result, 'abcabcabc'>>
  })

  test('should be empty when repeating 0 times', () => {
    const data = 'abc'
    const result = repeat(data)
    expect(result).toEqual('')
    type test = Expect<Equal<typeof result, ''>>
  })

  test('should throw when trying to repeat with negative number', () => {
    const data = 'abc'
    expect(() => repeat(data, -1)).toThrow()
    type test = Expect<Equal<Repeat<'a', -1>, never>>
  })

  test('should correctly type union inputs without creating permutations', () => {
    const data = 'a' as 'a' | 'b'
    const result = repeat(data, 2)
    expect(['aa', 'bb']).toContain(result)
    type test = Expect<Equal<typeof result, 'aa' | 'bb'>>
  })

  test('should fall back to string type for large repeat counts', () => {
    const result = repeat('═', 80)
    expect(result).toEqual('═'.repeat(80))
    type test = Expect<Equal<typeof result, string>>
  })

  test('should resolve a numeric enum member as its value', () => {
    const result = repeat('ab', Count.Two)
    expect(result).toEqual('abab')
    type test = Expect<Equal<typeof result, 'abab'>>
  })
})
