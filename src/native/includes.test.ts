import {
  type Includes,
  includes,
  includesGuard,
  type WhenIncludes,
} from './includes.js'

namespace TypeTests {
  type test1 = Expect<Equal<Includes<'abcde', 'bcd'>, true>>
  type test2 = Expect<Equal<Includes<string, 'bcd'>, boolean>>
  type test3 = Expect<Equal<Includes<'abcde', string>, boolean>>
  type test4 = Expect<Equal<Includes<'abcde' | 'xyz', 'bcd'>, boolean>>
  type test5 = Expect<Equal<Includes<'abcde' | 'xbcdy', 'bcd'>, true>>
}

namespace PerMemberTypeTests {
  type test1 = Expect<Equal<Includes<'abc', 'a' | 'x'>, boolean>>
  type test2 = Expect<Equal<Includes<'abc', 'a' | 'b'>, true>>
  type test3 = Expect<Equal<Includes<'abc', 'x' | 'y'>, false>>
  type test4 = Expect<Equal<Includes<'abc' | 'xbc', 'b', 1>, true>>
  type test5 = Expect<Equal<Includes<'abc' | 'bca', 'a', 1>, boolean>>
  type test6 = Expect<Equal<Includes<'abc' | 'xyz', 'a' | 'x'>, boolean>>
}

namespace PositionTypeTests {
  type test1 = Expect<Equal<Includes<'abc', 'a', -1000>, true>>
  type test2 = Expect<Equal<Includes<'abc', '', 10>, true>>
  type test3 = Expect<Equal<Includes<'abc', 'c', 100>, false>>
  type test4 = Expect<Equal<Includes<'abc', 'a', -1 | 2>, boolean>>
  type test5 = Expect<Equal<Includes<'abc', 'c', 0 | 2>, true>>
  type test6 = Expect<Equal<Includes<'abc', 'a', 1 | undefined>, boolean>>
  type test7 = Expect<Equal<Includes<'abc', 'c', 1 | undefined>, true>>
  type test8 = Expect<Equal<Includes<'abc', 'a', undefined>, true>>
  type test9 = Expect<Equal<Includes<'abc', 'a', number>, boolean>>
  type test10 = Expect<Equal<Includes<'abc', 'b', 1.5>, boolean>>
  type test11 = Expect<Equal<Includes<'abc', 'a', 1e21>, boolean>>
  type test12 = Expect<Equal<Includes<'abc', 'a', 1000>, boolean>>
  type test13 = Expect<
    Equal<Includes<'abc', 'a', number & { __brand: 'x' }>, boolean>
  >
  type test14 = Expect<Equal<Includes<'abc', '', number>, true>>
  type test15 = Expect<Equal<Includes<'abc', 'b', 10000>, boolean>>
  type test16 = Expect<Equal<Includes<'abc', 'b', -10000>, true>>
}

namespace NonLiteralTypeTests {
  type test1 = Expect<Equal<Includes<`a${string}`, 'b'>, boolean>>
  type test2 = Expect<Equal<Includes<`a${string}`, 'a'>, true>>
  type test3 = Expect<Equal<Includes<Uppercase<string>, 'A'>, boolean>>
  type test4 = Expect<Equal<Includes<string, ''>, true>>
  type test5 = Expect<Equal<Includes<'abc', `a${string}`>, boolean>>
}

describe('includes', () => {
  const text = 'abcde'

  describe('without offset', () => {
    test('should return true when text contains search', () => {
      const result = includes(text, 'bcd')
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
    })
    test('should return false when text does not end with search', () => {
      const result = includes(text, 'hello')
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, false>>
    })
  })

  describe('with offset', () => {
    test('should return true when offset text does contain search', () => {
      const result = includes(text, 'c', 1)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
    })
    test('should return true when offset text does contain search (multi-char)', () => {
      const result = includes(text, 'bcd', 1)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
    })
    test('should return false when offset string does not contain search', () => {
      const result = includes(text, 'abc', 3)
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, false>>
    })
  })

  describe('with bad offset', () => {
    test('should ignore offset when the offset is negative', () => {
      const result = includes(text, 'a', -100)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
    })
    test('should return false when text contains search but offset is greater than text length', () => {
      const result = includes(text, 'c', 10)
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, false>>
    })
  })

  describe('with a position that is not a whole-number literal', () => {
    test('should check both cases when the position may be undefined', () => {
      const result = includes(text, 'a', undefined as 1 | undefined)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, boolean>>
    })
    test('should return boolean for a position typed number', () => {
      const position: number = 1
      const result = includes(text, 'b', position)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, boolean>>
    })
    test('should return boolean for a fractional position', () => {
      const result = includes(text, 'b', 1.5)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, boolean>>
    })
  })

  describe('with a union of searches', () => {
    test('should check each search on its own', () => {
      const result = includes(text, 'a' as 'a' | 'x')
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, boolean>>
    })
  })

  describe('with an explicit undefined position', () => {
    test('should search from the start', () => {
      const result = includes(text, 'a', undefined)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
    })
  })

  describe('as a value', () => {
    type Check = (text: string, search: string, position?: number) => boolean
    test('is assignable to a function type with an optional position', () => {
      const check: Check = includes
      const checks: Record<string, Check> = { includes }
      expect(check('abc', 'b', 1)).toBe(true)
      expect(checks.includes('abc', 'a', 1)).toBe(false)
    })
    test('can be passed as a callback typed with an optional position', () => {
      const run = (fn: Check) => fn('abc', 'c', 2)
      expect(run(includes)).toBe(true)
    })
  })
})

namespace GuardTypeTests {
  // keeps the members that contain the search, drops the ones that don't
  type test1 = Expect<Equal<WhenIncludes<'abcde' | 'xyz', 'bcd'>, 'abcde'>>
  type test2 = Expect<
    Equal<WhenIncludes<'abcde' | 'xbcdy' | 'xyz', 'bcd'>, 'abcde' | 'xbcdy'>
  >
  // a single non-matching member narrows to `never`
  type test3 = Expect<Equal<WhenIncludes<'xyz', 'bcd'>, never>>
  // non-literal members can't be ruled out, so they're kept
  type test4 = Expect<
    Equal<WhenIncludes<string, 'bcd'>, `${string}bcd${string}`>
  >
  type test5 = Expect<Equal<WhenIncludes<'abcde', string>, 'abcde'>>
  // honors the position argument
  type test6 = Expect<Equal<WhenIncludes<'abcde', 'a', 1>, never>>
  type test7 = Expect<Equal<WhenIncludes<'abcde', 'c', 1>, 'abcde'>>
}

describe('includesGuard', () => {
  describe('type narrowing', () => {
    test('narrows a union to the members that contain the search', () => {
      const reportType = 'HouseCalendar' as
        | 'HouseCalendar'
        | 'SenateCalendar'
        | 'HouseFirstReading'
        | 'CurrentStatus'

      if (includesGuard(reportType, 'Calendar')) {
        type test = Expect<
          Equal<typeof reportType, 'HouseCalendar' | 'SenateCalendar'>
        >
        expect(reportType.includes('Calendar')).toBe(true)
      } else {
        type test = Expect<
          Equal<typeof reportType, 'HouseFirstReading' | 'CurrentStatus'>
        >
      }
    })
    test('narrows a union of searches when every search agrees on each member', () => {
      const text = 'abc' as 'abc' | 'xyz'
      if (includesGuard(text, 'b' as 'b' | 'c')) {
        type test = Expect<Equal<typeof text, 'abc'>>
      } else {
        type test = Expect<Equal<typeof text, 'xyz'>>
      }
    })
    test('keeps a non-literal text in the else branch', () => {
      const text = 'a/b' as string
      if (includesGuard(text, '/')) {
        type test = Expect<Equal<typeof text, `${string}/${string}`>>
      } else {
        type test = Expect<Equal<typeof text, string>>
      }
    })
    test('keeps a template text in the else branch', () => {
      const text = 'id-1' as `id-${string}`
      if (includesGuard(text, '1')) {
        type test = Expect<
          Equal<typeof text, `id-${string}` & `${string}1${string}`>
        >
      } else {
        type test = Expect<Equal<typeof text, `id-${string}`>>
      }
    })
  })

  describe('when the result is not known for a member', () => {
    const text = 'abc' as 'abc' | 'xyz'
    test('does not narrow for a non-literal search', () => {
      const search = 'a' as string
      if (includesGuard(text, search)) {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
      } else {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
      }
    })
    test('does not narrow for a union of searches that splits a member', () => {
      if (includesGuard(text, 'a' as 'a' | 'x')) {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
      } else {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
      }
    })
    test('does not narrow for a position typed number', () => {
      const position: number = 1
      if (includesGuard(text, 'a', position)) {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
      } else {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
      }
    })
    test('does not narrow when the position may be undefined', () => {
      if (includesGuard(text, 'a', undefined as 1 | undefined)) {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
        expect(text).toBe('abc')
      } else {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
      }
    })
    test('does not narrow a non-literal text for an empty search among others', () => {
      const str = 'abc' as string
      if (includesGuard(str, '' as '' | 'x')) {
        type test = Expect<Equal<typeof str, string>>
      } else {
        type test = Expect<Equal<typeof str, string>>
      }
    })
  })

  describe('runtime behavior', () => {
    const text = 'abcde'

    test('returns a plain boolean (narrowing trades away the literal)', () => {
      const result = includesGuard(text, 'bcd')
      type test = Expect<Equal<typeof result, boolean>>
      expect(result).toBe(true)
    })
    test('returns false when text does not contain search', () => {
      expect(includesGuard(text, 'xyz')).toBe(false)
    })
    test('honors the position argument', () => {
      expect(includesGuard(text, 'a', 1)).toBe(false)
      expect(includesGuard(text, 'c', 1)).toBe(true)
    })
  })
})
