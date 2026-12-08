import {
  type StartsWith,
  startsWith,
  startsWithGuard,
  type WhenStartsWith,
} from './starts-with.js'

namespace TypeTests {
  type test1 = Expect<Equal<StartsWith<'abc', 'a'>, true>>
  type test2 = Expect<Equal<StartsWith<'abc', 'b', 1>, true>>
  type test3 = Expect<Equal<StartsWith<Uppercase<string>, 'a'>, boolean>>
  type test4 = Expect<Equal<StartsWith<string, 'a'>, boolean>>
  type test5 = Expect<Equal<StartsWith<'abc', string>, boolean>>
  type test6 = Expect<Equal<StartsWith<'abc', 'a', number>, boolean>>
  type test7 = Expect<Equal<StartsWith<`abc${string}`, 'a'>, true>>
  type test8 = Expect<Equal<StartsWith<`cba${string}`, 'a'>, false>>
  type test9 = Expect<Equal<StartsWith<`abc${string}`, 'abc'>, true>>
  type test10 = Expect<Equal<StartsWith<`abc${string}`, 'b', 1>, true>>
  type test11 = Expect<Equal<StartsWith<'abc' | 'def', 'a'>, boolean>>
  type test12 = Expect<Equal<StartsWith<'abc' | 'axy', 'a'>, true>>
}

namespace PerMemberTypeTests {
  type test1 = Expect<Equal<StartsWith<'abc', 'a' | 'x'>, boolean>>
  type test2 = Expect<Equal<StartsWith<'abc', 'a' | 'ab'>, true>>
  type test3 = Expect<Equal<StartsWith<'abc' | 'xbc', 'b', 1>, true>>
  type test4 = Expect<Equal<StartsWith<'abc' | 'bca', 'c', 1>, boolean>>
}

namespace PositionTypeTests {
  type test1 = Expect<Equal<StartsWith<'abc', 'a', -1000>, true>>
  type test2 = Expect<Equal<StartsWith<'abc', '', 10>, true>>
  type test3 = Expect<Equal<StartsWith<'abc', 'c', 100>, false>>
  type test4 = Expect<Equal<StartsWith<'abc', 'a', -1 | 1>, boolean>>
  type test5 = Expect<Equal<StartsWith<'abc', 'c', 2 | 5>, boolean>>
  type test6 = Expect<Equal<StartsWith<'abc', 'a', 1 | undefined>, boolean>>
  type test7 = Expect<Equal<StartsWith<'aab', 'a', 1 | undefined>, true>>
  type test8 = Expect<Equal<StartsWith<'abc', 'a', undefined>, true>>
  type test9 = Expect<Equal<StartsWith<'abc', 'b', 1.5>, boolean>>
  type test10 = Expect<Equal<StartsWith<'abc', 'a', 1e21>, boolean>>
  type test11 = Expect<Equal<StartsWith<'abc', 'a', 1000>, boolean>>
  type test12 = Expect<
    Equal<StartsWith<'abc', 'a', number & { __brand: 'x' }>, boolean>
  >
  type test13 = Expect<Equal<StartsWith<'abc', '', number>, true>>
  type test14 = Expect<Equal<StartsWith<'abc', 'b', 100000>, boolean>>
}

describe('startsWith', () => {
  const text = 'abc'

  describe('without offset', () => {
    test('should return true when text starts with search', () => {
      const result = startsWith(text, 'a')
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
    })
    test('should return false when text does not start with search', () => {
      const result = startsWith(text, 'b')
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, false>>
    })
  })

  describe('with offset', () => {
    test('should return true when offset text starts with search', () => {
      const result = startsWith(text, 'b', 1)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
    })
    test('should return false when offset string does not start with search', () => {
      const result = startsWith(text, 'a', 1)
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, false>>
    })
  })

  describe('with bad offset', () => {
    test('should return true when text starts with search and offset is negative', () => {
      const result = startsWith(text, 'a', -1)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
    })
    test('should return false when offset is greater than text length', () => {
      const result = startsWith(text, 'a', 10)
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, false>>
    })
  })

  describe('with a position that is not a whole-number literal', () => {
    test('should check both cases when the position may be undefined', () => {
      const result = startsWith(text, 'a', undefined as 1 | undefined)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, boolean>>
    })
    test('should return boolean for a position typed number', () => {
      const position: number = 1
      const result = startsWith(text, 'b', position)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, boolean>>
    })
    test('should return boolean for a fractional position', () => {
      const result = startsWith(text, 'b', 1.5)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, boolean>>
    })
  })

  describe('with an explicit undefined position', () => {
    test('should check from the start', () => {
      const result = startsWith(text, 'a', undefined)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
    })
  })

  describe('as a value', () => {
    type Check = (text: string, search: string, position?: number) => boolean
    test('is assignable to a function type with an optional position', () => {
      const check: Check = startsWith
      const checks: Record<string, Check> = { startsWith }
      expect(check('abc', 'b', 1)).toBe(true)
      expect(checks.startsWith('abc', 'a', 1)).toBe(false)
    })
    test('can be passed as a callback typed with an optional position', () => {
      const run = (fn: Check) => fn('abc', 'c', 2)
      expect(run(startsWith)).toBe(true)
    })
  })
})

namespace GuardTypeTests {
  // keeps the members that start with the search, drops the ones that don't
  type test1 = Expect<Equal<WhenStartsWith<'abc' | 'xyz', 'a'>, 'abc'>>
  type test2 = Expect<
    Equal<WhenStartsWith<'abc' | 'axy' | 'xyz', 'a'>, 'abc' | 'axy'>
  >
  // a single non-matching member narrows to `never`
  type test3 = Expect<Equal<WhenStartsWith<'xyz', 'a'>, never>>
  // non-literal members can't be ruled out, so they're kept
  type test4 = Expect<Equal<WhenStartsWith<string, 'a'>, `a${string}`>>
  type test5 = Expect<Equal<WhenStartsWith<'abc', string>, 'abc'>>
  // honors the position argument
  type test6 = Expect<
    Equal<WhenStartsWith<'abc' | 'xbc', 'b', 1>, 'abc' | 'xbc'>
  >
}

describe('startsWithGuard', () => {
  describe('type narrowing', () => {
    test('narrows a union to the members that start with the search', () => {
      const reportType = 'HouseCalendar' as
        | 'HouseCalendar'
        | 'HouseFirstReading'
        | 'SenateCalendar'

      if (startsWithGuard(reportType, 'House')) {
        type test = Expect<
          Equal<typeof reportType, 'HouseCalendar' | 'HouseFirstReading'>
        >
        expect(reportType.startsWith('House')).toBe(true)
      } else {
        type test = Expect<Equal<typeof reportType, 'SenateCalendar'>>
      }
    })
    test('keeps a non-literal text in the else branch', () => {
      const path = '/api/users' as string
      if (startsWithGuard(path, '/api')) {
        type test = Expect<Equal<typeof path, `/api${string}`>>
      } else {
        type test = Expect<Equal<typeof path, string>>
      }
    })
    test('keeps a template text in the else branch', () => {
      const file = 'a.json' as `${string}.json`
      if (startsWithGuard(file, '/api')) {
        type test = Expect<
          Equal<typeof file, `${string}.json` & `/api${string}`>
        >
      } else {
        type test = Expect<Equal<typeof file, `${string}.json`>>
      }
    })
    test('narrows a non-literal text with a position to the strings that contain the search', () => {
      const path = '/api/users' as string
      if (startsWithGuard(path, 'api', 1)) {
        type test = Expect<Equal<typeof path, `${string}api${string}`>>
      } else {
        type test = Expect<Equal<typeof path, string>>
      }
    })
  })

  describe('when the result is not known for a member', () => {
    const text = 'abc' as 'abc' | 'bc'
    test('does not narrow for a non-literal search', () => {
      const search = 'a' as string
      if (startsWithGuard(text, search)) {
        type test = Expect<Equal<typeof text, 'abc' | 'bc'>>
      } else {
        type test = Expect<Equal<typeof text, 'abc' | 'bc'>>
      }
    })
    test('does not narrow for a union of searches that splits a member', () => {
      if (startsWithGuard(text, 'a' as 'a' | 'b')) {
        type test = Expect<Equal<typeof text, 'abc' | 'bc'>>
      } else {
        type test = Expect<Equal<typeof text, 'abc' | 'bc'>>
      }
    })
    test('does not narrow for a fractional position', () => {
      if (startsWithGuard(text, 'b', 1.5)) {
        type test = Expect<Equal<typeof text, 'abc' | 'bc'>>
      } else {
        type test = Expect<Equal<typeof text, 'abc' | 'bc'>>
      }
    })
    test('does not narrow when the position may be undefined', () => {
      if (startsWithGuard(text, 'b', undefined as 1 | undefined)) {
        type test = Expect<Equal<typeof text, 'abc' | 'bc'>>
      } else {
        type test = Expect<Equal<typeof text, 'abc' | 'bc'>>
        expect(text).toBe('abc')
      }
    })
    test('narrows when the position may be undefined but gives the same result', () => {
      const word = 'aab' as 'aab' | 'xy'
      if (startsWithGuard(word, 'a', undefined as 1 | undefined)) {
        type test = Expect<Equal<typeof word, 'aab'>>
      } else {
        type test = Expect<Equal<typeof word, 'xy'>>
      }
    })
  })

  describe('runtime behavior', () => {
    const text = 'abc'

    test('returns a plain boolean (narrowing trades away the literal)', () => {
      const result = startsWithGuard(text, 'a')
      type test = Expect<Equal<typeof result, boolean>>
      expect(result).toBe(true)
    })
    test('returns false when text does not start with search', () => {
      expect(startsWithGuard(text, 'b')).toBe(false)
    })
    test('honors the position argument', () => {
      expect(startsWithGuard(text, 'b', 1)).toBe(true)
    })
  })
})
