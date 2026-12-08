import { type Truncate, truncate } from './truncate.js'

namespace TruncateTests {
  type test1 = Expect<Equal<Truncate<'Hello, world', 9>, 'Hello,...'>>
  type test2 = Expect<Equal<Truncate<'Hello, world', 12>, 'Hello, world'>>
  type test3 = Expect<Equal<Truncate<'Hello, world', 2>, '...'>>
  type test4 = Expect<Equal<Truncate<'Hello, world', 9, '[...]'>, 'Hell[...]'>>
  type test5 = Expect<Equal<Truncate<'Hello, world', -1>, '...'>>
  type test6 = Expect<Equal<Truncate<'Hello, world', 0, '[...]'>, '[...]'>>
  type test7 = Expect<Equal<Truncate<string, 0, '[...]'>, string>>
  type test8 = Expect<Equal<Truncate<Uppercase<string>, 0, '[...]'>, string>>
  type test9 = Expect<Equal<Truncate<'Hello, world', number, '[...]'>, string>>
  type test10 = Expect<Equal<Truncate<'Hello, world', 0, string>, string>>
}

namespace TruncateUnionTests {
  type test1 = Expect<
    Equal<Truncate<'Hello' | 'Hello, world', 5>, 'Hello' | 'He...'>
  >
  type test2 = Expect<
    Equal<Truncate<'Hello, world', 5 | 9>, 'He...' | 'Hello,...'>
  >
  type test3 = Expect<
    Equal<Truncate<'Hello, world', 6, '..' | '...'>, 'Hell..' | 'Hel...'>
  >
  type test4 = Expect<
    Equal<
      Truncate<'Hi' | 'Hello, world', 2 | 9, '' | '[...]'>,
      'Hi' | 'He' | '[...]' | 'Hello, wo' | 'Hell[...]'
    >
  >
  type test5 = Expect<
    Equal<
      Truncate<'Hello' | 'Hello, world', -1 | 5 | 12.5>,
      '...' | 'Hello' | 'He...' | 'Hello, world'
    >
  >
  type test6 = Expect<Equal<Truncate<'' | 'Hi', 1, '[...]'>, '' | '[...]'>>
  type test7 = Expect<Equal<Truncate<'Hello' | string, 3>, string>>
  type test8 = Expect<Equal<Truncate<'Hello' | Uppercase<string>, 3>, string>>
  type test9 = Expect<Equal<Truncate<'Hello', 3 | number>, string>>
  type test10 = Expect<Equal<Truncate<'Hello', 3, '..' | string>, string>>
}

namespace TruncateNonIntegerTests {
  type test1 = Expect<Equal<Truncate<'Hello, world', 9.5>, 'Hello,...'>>
  type test2 = Expect<Equal<Truncate<'Hello, world', 11.5>, 'Hello, w...'>>
  type test3 = Expect<Equal<Truncate<'Hello, world', 12.5>, 'Hello, world'>>
  type test4 = Expect<Equal<Truncate<'Hello, world', 20.5>, 'Hello, world'>>
  type test5 = Expect<Equal<Truncate<'Hello, world', 3.5>, '...'>>
  type test6 = Expect<Equal<Truncate<'Hello, world', 2.5>, '...'>>
  type test7 = Expect<Equal<Truncate<'Hello, world', 2.5, ''>, 'He'>>
  type test8 = Expect<Equal<Truncate<'Hello, world', 0.5, ''>, ''>>
  type test9 = Expect<Equal<Truncate<'Hello, world', -0.5>, '...'>>
  type test10 = Expect<Equal<Truncate<'', -0.5>, '...'>>
  type test11 = Expect<Equal<Truncate<'', 0.5>, ''>>
  type test12 = Expect<Equal<Truncate<'Hello, world', 1e21>, 'Hello, world'>>
  type test13 = Expect<Equal<Truncate<'Hello, world', -1e21>, '...'>>
  type test14 = Expect<Equal<Truncate<'Hello, world', 1e-7, ''>, ''>>
  type test15 = Expect<Equal<Truncate<'Hello, world', 1e-7>, '...'>>
  type test16 = Expect<Equal<Truncate<'Hello', 0.5>, '...'>>
}

namespace TruncateNumberFormTests {
  type test1 = Expect<Equal<Truncate<'Hello, world', -0>, '...'>>
  type test2 = Expect<Equal<Truncate<'Hello, world', -0, ''>, ''>>
  type test3 = Expect<Equal<Truncate<'', -0>, ''>>
  type test4 = Expect<Equal<Truncate<'Hello, world', 0x0a>, 'Hello, ...'>>
  type test5 = Expect<Equal<Truncate<'Hello, world', 0x10>, 'Hello, world'>>
}

namespace TruncateLargeLengthTests {
  type test1 = Expect<
    Equal<Truncate<'Hello, world', 10 | 5000>, 'Hello, ...' | 'Hello, world'>
  >
  type test2 = Expect<Equal<Truncate<'abc', 3 | 1500>, 'abc'>>
  type test3 = Expect<Equal<Truncate<'abc', 1000>, 'abc'>>
  type test4 = Expect<Equal<Truncate<'Hello, world', 1000.5>, 'Hello, world'>>
  type test5 = Expect<Equal<Truncate<'Hello, world', 999>, 'Hello, world'>>
  type test6 = Expect<Equal<Truncate<'Hello, world', 999.5>, 'Hello, world'>>
  type test7 = Expect<Equal<Truncate<'Hello, world', 1e20>, 'Hello, world'>>
  type test8 = Expect<
    Equal<Truncate<'' | 'Hi', -1 | 5000, '[...]'>, '[...]' | '' | 'Hi'>
  >
  type test9 = Expect<Equal<Truncate<'Hello, world', 1e999>, 'Hello, world'>>
  type test10 = Expect<Equal<Truncate<'Hello, world', -1e999>, '...'>>
}

namespace TruncateBrandedLengthTests {
  type Size = number & { __brand: 'Size' }
  type test1 = Expect<Equal<Truncate<'Hello, world', Size>, string>>
  type test2 = Expect<Equal<Truncate<'Hello, world', Size | 5>, string>>
}

namespace TruncateBrandedLongTests {
  type Size = number & { __brand: 'Size' }
  type Long = 'abcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghij'
  type test1 = Expect<Equal<Truncate<Long, Size>, string>>
  type test2 = Expect<Equal<Truncate<Long, Size | 5>, string>>
  type test3 = Expect<Equal<Truncate<Long, 8 & { __brand: 'Size' }>, string>>
}

enum Size {
  Zero,
  Two = 2,
  Eight = 8,
  Twenty = 20,
}
enum NegativeSize {
  MinusOne = -1,
}
enum FractionalSize {
  EightAndHalf = 8.5,
}
declare enum ComputedSize {
  Length,
}

namespace TruncateEnumLengthTests {
  type test1 = Expect<Equal<Truncate<'Hello, world', Size.Two, ''>, 'He'>>
  type test2 = Expect<Equal<Truncate<'Hello, world', Size.Eight>, 'Hello...'>>
  type test3 = Expect<
    Equal<Truncate<'Hello, world', Size.Twenty>, 'Hello, world'>
  >
  type test4 = Expect<
    Equal<Truncate<'Hello, world', NegativeSize.MinusOne>, '...'>
  >
  type test5 = Expect<
    Equal<Truncate<'Hello, world', FractionalSize.EightAndHalf>, 'Hello...'>
  >
  type test7 = Expect<
    Equal<Truncate<'Hello, world', Size>, '...' | 'Hello...' | 'Hello, world'>
  >
  type test8 = Expect<
    Equal<Truncate<'Hello, world', Size.Eight | 5>, 'Hello...' | 'He...'>
  >
  type test9 = Expect<
    Equal<Truncate<'Hello, world', ComputedSize.Length>, string>
  >
}

describe('truncate', () => {
  test('truncate small sentence does nothing', () => {
    const expected = 'Hello' as const
    const result = truncate('Hello', 9)
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('truncate big sentence truncate', () => {
    const expected = 'Hello ...' as const
    const result = truncate('Hello world', 9)
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('truncate with negative integer does truncate', () => {
    const expected = '...' as const
    const result = truncate('Hello world', -1)
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('truncate big sentence with specified omission', () => {
    const expected = 'Hello[...]' as const
    const result = truncate('Hello world', 10, '[...]')
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('truncate small sentence with specified omission', () => {
    const expected = 'Hello' as const
    const result = truncate('Hello', 10, '[...]')
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  describe('when there is no room for the sentence', () => {
    test('length 0 returns only the omission', () => {
      const expected = '...' as const
      const result = truncate('Hello, World', 0)
      expect(result).toEqual(expected)
      type test = Expect<Equal<typeof result, typeof expected>>
    })

    test('length smaller than the omission returns only the omission', () => {
      const expected = '...' as const
      const result = truncate('Hello, World', 2)
      expect(result).toEqual(expected)
      type test = Expect<Equal<typeof result, typeof expected>>
    })

    test('length equal to the omission length returns only the omission', () => {
      const expected = '...' as const
      const result = truncate('Hello, World', 3)
      expect(result).toEqual(expected)
      type test = Expect<Equal<typeof result, typeof expected>>
    })

    test('custom omission longer than length returns only the omission', () => {
      const expected = '[...]' as const
      const result = truncate('Hello, World', 2, '[...]')
      expect(result).toEqual(expected)
      type test = Expect<Equal<typeof result, typeof expected>>
    })

    test('custom omission with length 0 returns only the omission', () => {
      const expected = '[...]' as const
      const result = truncate('Hello, World', 0, '[...]')
      expect(result).toEqual(expected)
      type test = Expect<Equal<typeof result, typeof expected>>
    })

    test('sentence shorter than length is unchanged', () => {
      const expected = 'Hi' as const
      const result = truncate('Hi', 4, '[...]')
      expect(result).toEqual(expected)
      type test = Expect<Equal<typeof result, typeof expected>>
    })

    test('sentence equal to length is unchanged', () => {
      const expected = 'Hi' as const
      const result = truncate('Hi', 2)
      expect(result).toEqual(expected)
      type test = Expect<Equal<typeof result, typeof expected>>
    })

    test('empty sentence with length 0 is unchanged', () => {
      const expected = '' as const
      const result = truncate('', 0)
      expect(result).toEqual(expected)
      type test = Expect<Equal<typeof result, typeof expected>>
    })

    test('negative length still returns only the omission', () => {
      const expected = '[...]' as const
      const result = truncate('Hello, World', -1, '[...]')
      expect(result).toEqual(expected)
      type test = Expect<Equal<typeof result, typeof expected>>
    })

    test('length one below a custom omission returns only the omission', () => {
      const expected = '[...]' as const
      const result = truncate('Hello, World', 4, '[...]')
      expect(result).toEqual(expected)
      type test = Expect<Equal<typeof result, typeof expected>>
    })

    test('omission longer than the sentence returns only the omission', () => {
      const expected = '[...]' as const
      const result = truncate('Hi', 1, '[...]')
      expect(result).toEqual(expected)
      type test = Expect<Equal<typeof result, typeof expected>>
    })

    test('empty omission with length 0 returns an empty string', () => {
      const expected = '' as const
      const result = truncate('Hello, World', 0, '')
      expect(result).toEqual(expected)
      type test = Expect<Equal<typeof result, typeof expected>>
    })
  })

  describe('with unions', () => {
    test('a union sentence truncates each member on its own', () => {
      const sentence = 'Hello, world' as 'Hello' | 'Hello, world'
      const result = truncate(sentence, 5)
      expect(result).toEqual('He...')
      type test = Expect<Equal<typeof result, 'Hello' | 'He...'>>
    })

    test('a union length gives the result of every length', () => {
      const length = 9 as 5 | 9
      const result = truncate('Hello, world', length)
      expect(result).toEqual('Hello,...')
      type test = Expect<Equal<typeof result, 'He...' | 'Hello,...'>>
    })

    test('a union omission pairs each omission with its own length', () => {
      const omission = '..' as '..' | '...'
      const result = truncate('Hello, world', 6, omission)
      expect(result).toEqual('Hell..')
      type test = Expect<Equal<typeof result, 'Hell..' | 'Hel...'>>
    })

    test('unions of every argument give every combination', () => {
      const sentence = 'Hello, world' as 'Hi' | 'Hello, world'
      const length = 9 as 2 | 9
      const omission = '[...]' as '' | '[...]'
      const result = truncate(sentence, length, omission)
      expect(result).toEqual('Hell[...]')
      type test = Expect<
        Equal<typeof result, 'Hi' | 'He' | '[...]' | 'Hello, wo' | 'Hell[...]'>
      >
    })

    test('a union length with a member of 1000 or more', () => {
      const length = 5000 as 10 | 5000
      const result = truncate('Hello, world', length)
      expect(result).toEqual('Hello, world')
      type test = Expect<Equal<typeof result, 'Hello, ...' | 'Hello, world'>>
    })
  })

  describe('with a non-integer length', () => {
    test('rounds the length down', () => {
      const expected = 'Hello,...' as const
      const result = truncate('Hello, world', 9.5)
      expect(result).toEqual(expected)
      type test = Expect<Equal<typeof result, typeof expected>>
    })

    test('keeps a sentence shorter than the length', () => {
      const expected = 'Hello, world' as const
      const result = truncate('Hello, world', 12.5)
      expect(result).toEqual(expected)
      type test = Expect<Equal<typeof result, typeof expected>>
    })

    test('returns only the omission below the omission length', () => {
      const expected = '...' as const
      const result = truncate('Hello, world', 2.5)
      expect(result).toEqual(expected)
      type test = Expect<Equal<typeof result, typeof expected>>
    })

    test('keeps the whole part with an empty omission', () => {
      const expected = 'He' as const
      const result = truncate('Hello, world', 2.5, '')
      expect(result).toEqual(expected)
      type test = Expect<Equal<typeof result, typeof expected>>
    })

    test('a negative fraction returns only the omission', () => {
      const expected = '...' as const
      const result = truncate('Hello, world', -0.5)
      expect(result).toEqual(expected)
      type test = Expect<Equal<typeof result, typeof expected>>
    })

    test('a fraction below one keeps an empty sentence', () => {
      const expected = '' as const
      const result = truncate('', 0.5)
      expect(result).toEqual(expected)
      type test = Expect<Equal<typeof result, typeof expected>>
    })
  })

  describe('with an infinite length', () => {
    test('keeps the sentence', () => {
      const expected = 'Hello, world' as const
      const result = truncate('Hello, world', Infinity as 1e999)
      expect(result).toEqual(expected)
      type test = Expect<Equal<typeof result, typeof expected>>
    })

    test('returns only the omission when negative', () => {
      const expected = '...' as const
      const result = truncate('Hello, world', -Infinity as -1e999)
      expect(result).toEqual(expected)
      type test = Expect<Equal<typeof result, typeof expected>>
    })
  })

  test('resolves a numeric enum member as its value', () => {
    const result = truncate('Hello, world', Size.Eight)
    expect(result).toEqual('Hello...')
    type test = Expect<Equal<typeof result, 'Hello...'>>
  })

  test('types a branded number length as a number', () => {
    const long =
      'abcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghij' as const
    const result = truncate(long, 8 as number & { __brand: 'Size' })
    expect(result).toEqual('abcde...')
    type test = Expect<Equal<typeof result, string>>
  })
})
