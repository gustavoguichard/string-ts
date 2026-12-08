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
})
