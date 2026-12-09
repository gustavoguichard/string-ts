import {
  type EndsWith,
  endsWith,
  endsWithGuard,
  type WhenEndsWith,
} from './ends-with.js'
import {
  type Includes,
  includes,
  includesGuard,
  type WhenIncludes,
} from './includes.js'
import { type Slice, slice } from './slice.js'
import {
  type StartsWith,
  startsWith,
  startsWithGuard,
  type WhenStartsWith,
} from './starts-with.js'

namespace TypeTests {
  type test1 = Expect<Equal<EndsWith<'abc', 'c'>, true>>
  type test2 = Expect<Equal<EndsWith<'abc', 'b'>, false>>
  type test3 = Expect<Equal<EndsWith<'abc', 'b', 2>, true>>
  type test4 = Expect<Equal<EndsWith<'ab' | 'cab', 'b'>, true>>
  type test5 = Expect<Equal<Includes<'abc', 'b'>, true>>
  type test6 = Expect<Equal<Includes<'abc', 'a', 1>, false>>
  type test7 = Expect<Equal<StartsWith<'abc', 'a'>, true>>
  type test8 = Expect<Equal<StartsWith<'abc', 'b', 1>, true>>
  type test9 = Expect<Equal<Slice<'abcde'>, 'abcde'>>
  type test10 = Expect<Equal<Slice<'abcde', 1>, 'bcde'>>
  type test11 = Expect<Equal<Slice<'abcde', -2>, 'de'>>
  type test12 = Expect<Equal<Slice<'abcde', 1, 3>, 'bc'>>
  type test13 = Expect<Equal<Slice<'abcde', 1, -1>, 'bcd'>>
  type test14 = Expect<Equal<Slice<'ab' | 'abc', 1>, 'b' | 'bc'>>
  type test15 = Expect<Equal<WhenIncludes<'abc' | 'xbz', 'a', 1>, never>>
  type test16 = Expect<
    Equal<WhenStartsWith<'abc' | 'xbz', 'b', 1>, 'abc' | 'xbz'>
  >
  type test17 = Expect<
    Equal<WhenEndsWith<'abc' | 'xbz', 'b', 2>, 'abc' | 'xbz'>
  >
}

describe('with or without strictNullChecks', () => {
  describe('endsWith', () => {
    test('is exact when the position is omitted', () => {
      const result = endsWith('abc', 'c')
      expect(result).toBe(true)
      type test = Expect<Equal<typeof result, true>>
    })
    test('is exact with a position', () => {
      const result = endsWith('abc', 'b', 2)
      expect(result).toBe(true)
      type test = Expect<Equal<typeof result, true>>
    })
    test('is exact as a native override', () => {
      const omitted = 'abc'.endsWith('c')
      const positioned = 'abc'.endsWith('b', 2)
      expect(omitted).toBe(true)
      expect(positioned).toBe(true)
      type test1 = Expect<Equal<typeof omitted, true>>
      type test2 = Expect<Equal<typeof positioned, true>>
    })
    test('narrows both branches as a guard', () => {
      const text = 'abc' as 'abc' | 'xyz'
      if (endsWithGuard(text, 'c')) {
        type test = Expect<Equal<typeof text, 'abc'>>
        expect(text).toBe('abc')
      } else {
        type test = Expect<Equal<typeof text, 'xyz'>>
        expect.unreachable()
      }
    })
    test('narrows both branches as a guard with a position', () => {
      const text = 'abc' as 'abc' | 'xyz'
      if (endsWithGuard(text, 'a', 1)) {
        type test = Expect<Equal<typeof text, 'abc'>>
        expect(text).toBe('abc')
      } else {
        type test = Expect<Equal<typeof text, 'xyz'>>
        expect.unreachable()
      }
    })
  })

  describe('includes', () => {
    test('is exact when the position is omitted', () => {
      const result = includes('abc', 'b')
      expect(result).toBe(true)
      type test = Expect<Equal<typeof result, true>>
    })
    test('is exact with a position', () => {
      const result = includes('abc', 'a', 1)
      expect(result).toBe(false)
      type test = Expect<Equal<typeof result, false>>
    })
    test('is exact as a native override', () => {
      const omitted = 'abc'.includes('b')
      const positioned = 'abc'.includes('a', 1)
      expect(omitted).toBe(true)
      expect(positioned).toBe(false)
      type test1 = Expect<Equal<typeof omitted, true>>
      type test2 = Expect<Equal<typeof positioned, false>>
    })
    test('narrows both branches as a guard', () => {
      const text = 'abc' as 'abc' | 'xyz'
      if (includesGuard(text, 'b')) {
        type test = Expect<Equal<typeof text, 'abc'>>
        expect(text).toBe('abc')
      } else {
        type test = Expect<Equal<typeof text, 'xyz'>>
        expect.unreachable()
      }
    })
    test('narrows both branches as a guard with a position', () => {
      const text = 'abc' as 'abc' | 'xyz'
      if (includesGuard(text, 'b', 1)) {
        type test = Expect<Equal<typeof text, 'abc'>>
        expect(text).toBe('abc')
      } else {
        type test = Expect<Equal<typeof text, 'xyz'>>
        expect.unreachable()
      }
    })
  })

  describe('startsWith', () => {
    test('is exact when the position is omitted', () => {
      const result = startsWith('abc', 'a')
      expect(result).toBe(true)
      type test = Expect<Equal<typeof result, true>>
    })
    test('is exact with a position', () => {
      const result = startsWith('abc', 'b', 1)
      expect(result).toBe(true)
      type test = Expect<Equal<typeof result, true>>
    })
    test('is exact as a native override', () => {
      const omitted = 'abc'.startsWith('a')
      const positioned = 'abc'.startsWith('b', 1)
      expect(omitted).toBe(true)
      expect(positioned).toBe(true)
      type test1 = Expect<Equal<typeof omitted, true>>
      type test2 = Expect<Equal<typeof positioned, true>>
    })
    test('narrows both branches as a guard', () => {
      const text = 'abc' as 'abc' | 'xyz'
      if (startsWithGuard(text, 'a')) {
        type test = Expect<Equal<typeof text, 'abc'>>
        expect(text).toBe('abc')
      } else {
        type test = Expect<Equal<typeof text, 'xyz'>>
        expect.unreachable()
      }
    })
    test('narrows both branches as a guard with a position', () => {
      const text = 'abc' as 'abc' | 'xyz'
      if (startsWithGuard(text, 'b', 1)) {
        type test = Expect<Equal<typeof text, 'abc'>>
        expect(text).toBe('abc')
      } else {
        type test = Expect<Equal<typeof text, 'xyz'>>
        expect.unreachable()
      }
    })
  })

  describe('slice', () => {
    test('is exact when the end index is omitted', () => {
      const result = slice('abcde', 1)
      expect(result).toBe('bcde')
      type test = Expect<Equal<typeof result, 'bcde'>>
    })
    test('is exact with both indices', () => {
      const result = slice('abcde', 1, 3)
      expect(result).toBe('bc')
      type test = Expect<Equal<typeof result, 'bc'>>
    })
    test('is exact as a native override', () => {
      const omitted = 'abcde'.slice(1)
      const both = 'abcde'.slice(1, 3)
      expect(omitted).toBe('bcde')
      expect(both).toBe('bc')
      type test1 = Expect<Equal<typeof omitted, 'bcde'>>
      type test2 = Expect<Equal<typeof both, 'bc'>>
    })
  })
})
