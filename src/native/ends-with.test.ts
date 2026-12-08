import {
  type EndsWith,
  endsWith,
  endsWithGuard,
  type WhenEndsWith,
} from './ends-with.js'

namespace TypeTests {
  type test1 = Expect<Equal<EndsWith<'abc', 'c'>, true>>
  type test2 = Expect<Equal<EndsWith<string, 'c'>, boolean>>
  type test3 = Expect<Equal<EndsWith<Uppercase<string>, 'c'>, boolean>>
  type test4 = Expect<Equal<EndsWith<'abc', string>, boolean>>
  type test6 = Expect<Equal<EndsWith<'abcde', 'd', 4>, true>>
  type test7 = Expect<Equal<EndsWith<'abcde', 'e', 4>, false>>
  type test8 = Expect<Equal<EndsWith<'abcde', 'e', 6>, true>>
  type test9 = Expect<Equal<EndsWith<'abcde', 'e', -1>, false>>

  type testNegative1 = Expect<Equal<EndsWith<'abc', '', -1>, true>>
  type testNegative2 = Expect<Equal<EndsWith<'', '', -1>, true>>
  type testNegative3 = Expect<Equal<EndsWith<'abc', '', -0.5>, true>>
  type testNegative4 = Expect<Equal<EndsWith<string, '', -1>, true>>
  type testNegative5 = Expect<Equal<EndsWith<string, 'c', -1>, false>>
  type testNegative6 = Expect<Equal<EndsWith<'abc', '' | 'c', -1>, boolean>>

  // Template strings
  type testTS1 = Expect<Equal<EndsWith<`${string}cba`, 'a'>, true>>
  type testTS2 = Expect<Equal<EndsWith<`${string}abc`, 'a'>, false>>
  type testTS3 = Expect<Equal<EndsWith<`zyx${string}cba`, 'a'>, true>>
  type testTS4 = Expect<Equal<EndsWith<`xyz${string}abc`, 'a'>, false>>
  type testTS5 = Expect<Equal<EndsWith<`abc${string}xyz`, 'c', 3>, true>>
  type testTS6 = Expect<Equal<EndsWith<`abc${string}xyz`, 'c', 4>, boolean>>

  // Union types
  type testUnion1 = Expect<Equal<EndsWith<'abc' | 'xyz', 'c'>, boolean>>
  type testUnion2 = Expect<Equal<EndsWith<'abc' | 'xyzc', 'c'>, true>>
  type testUnion3 = Expect<Equal<EndsWith<'' | 'a', 'a', 0>, false>>
  type testUnion4 = Expect<Equal<EndsWith<'ab' | 'aba', 'a', 3>, boolean>>
  type testUnion5 = Expect<Equal<EndsWith<'abab' | 'b', 'b', 1>, boolean>>
  type testUnion6 = Expect<Equal<EndsWith<'ab' | 'abc', 'b', 2>, true>>
  type testUnion7 = Expect<Equal<EndsWith<'ab' | 'aba', 'a', -1>, false>>
}

namespace NonIntegerPositionTests {
  type test1 = Expect<Equal<EndsWith<'abc', 'b', 2.5>, true>>
  type test2 = Expect<Equal<EndsWith<'abc', 'c', 2.5>, false>>
  type test3 = Expect<Equal<EndsWith<'abc', 'c', 3.5>, true>>
  type test4 = Expect<Equal<EndsWith<'abc', 'a', 1.5>, true>>
  type test5 = Expect<Equal<EndsWith<'abc', 'ab', 2.7>, true>>
  type test6 = Expect<Equal<EndsWith<'abc', 'c', 9.5>, true>>
  type test7 = Expect<Equal<EndsWith<'abc', '', 0.5>, true>>
  type test8 = Expect<Equal<EndsWith<'abc', 'a', 0.5>, false>>
  type test9 = Expect<Equal<EndsWith<'abc', 'a', -0.5>, false>>

  type testExp1 = Expect<Equal<EndsWith<'abc', 'a', 1e-7>, false>>
  type testExp2 = Expect<Equal<EndsWith<'abc', '', 1e-7>, true>>
  type testExp3 = Expect<Equal<EndsWith<'abc', 'a', 1.5e-7>, false>>
  type testExp4 = Expect<Equal<EndsWith<'abc', 'c', 1e21>, true>>
  type testExp5 = Expect<Equal<EndsWith<'abc', 'b', 1e21>, false>>
  type testExp6 = Expect<Equal<EndsWith<'abc', 'c', 1e999>, true>>
  type testExp7 = Expect<Equal<EndsWith<'abc', 'c', -1e999>, false>>
  type testExp8 = Expect<Equal<EndsWith<'abc', '', -1e999>, true>>

  type testTS1 = Expect<Equal<EndsWith<`abc${string}xyz`, 'c', 3.5>, true>>
  type testTS2 = Expect<Equal<EndsWith<`abc${string}xyz`, 'z', 1e21>, true>>

  type testUnion1 = Expect<Equal<EndsWith<'ab', 'b', -1 | 2>, boolean>>
  type testUnion2 = Expect<Equal<EndsWith<'abc', 'b', 2 | 2.5>, true>>
  type testUnion3 = Expect<Equal<EndsWith<'abc', 'c', 2.5 | 3>, boolean>>
  type testUnion4 = Expect<
    Equal<EndsWith<'abc', 'b', 2.5 | undefined>, boolean>
  >
  type testUnion5 = Expect<Equal<EndsWith<'ab' | 'abc', 'b', 2.5>, true>>
  type testUnion6 = Expect<Equal<EndsWith<'abc', '' | 'c', 0.5>, boolean>>
  type testUnion7 = Expect<Equal<EndsWith<'abc', 'c', 3.5 | 1e21>, true>>
}

namespace LargePositionTypeTests {
  type test1 = Expect<Equal<EndsWith<'abc', 'c', 1000>, true>>
  type test2 = Expect<Equal<EndsWith<'abc', 'b', 1000>, false>>
  type test3 = Expect<Equal<EndsWith<'abc', 'bc', 5000>, true>>
  type test4 = Expect<Equal<EndsWith<'abc', 'ab', 5000>, false>>
  type test5 = Expect<Equal<EndsWith<'abc', 'a', -1000>, false>>
  type test6 = Expect<Equal<EndsWith<'abc', '', -5000>, true>>
}

namespace StartPositionTypeTests {
  type Long = 'abcdefghijabcdefghijabcdefghijabcdefghijabcdefghij'
  type test1 = Expect<Equal<EndsWith<Long, 'a', -1>, false>>
  type test2 = Expect<Equal<EndsWith<Long, '', -1>, true>>
  type test3 = Expect<Equal<EndsWith<Long, 'a', 0>, false>>
  type test4 = Expect<Equal<EndsWith<Long, '', 0>, true>>
  type test5 = Expect<Equal<EndsWith<Long, 'j', -0.5>, false>>
  type test6 = Expect<Equal<EndsWith<Long, 'j', -1e999>, false>>
  type test7 = Expect<Equal<EndsWith<Long, '' | 'a', -1>, boolean>>
  type test8 = Expect<Equal<EndsWith<Long, 'j', -1 | 1e999>, boolean>>

  type testAny1 = Expect<Equal<EndsWith<any, 'a', -1>, false>>
  type testAny2 = Expect<Equal<EndsWith<any, '', -1>, true>>
  type testAny3 = Expect<Equal<EndsWith<any, 'a', 0>, false>>
  type testAny4 = Expect<Equal<WhenEndsWith<any, 'a', -1>, never>>
}

namespace EmptySearchTests {
  type test1 = Expect<Equal<EndsWith<'abc', '', number>, true>>
  type test2 = Expect<Equal<EndsWith<'', '', number>, true>>
  type test3 = Expect<Equal<EndsWith<'ab' | 'abc', '', number>, true>>
  type test4 = Expect<Equal<EndsWith<string, '', number>, true>>
  type test5 = Expect<Equal<EndsWith<`a${string}`, '', number>, true>>
  type test6 = Expect<Equal<EndsWith<'abc', '', number | undefined>, true>>
  type test7 = Expect<Equal<EndsWith<string, '', number | undefined>, true>>
  type test8 = Expect<Equal<EndsWith<'abc', '' | 'a', number>, boolean>>
  type test9 = Expect<Equal<EndsWith<'abc', string, number>, boolean>>
  type test10 = Expect<Equal<EndsWith<'abc', 'c', number>, boolean>>
  type test11 = Expect<
    Equal<WhenEndsWith<'abc' | 'xyz', '', number>, 'abc' | 'xyz'>
  >
  type test12 = Expect<Equal<EndsWith<'abc', any, number>, boolean>>
  type test13 = Expect<Equal<EndsWith<'abc', any, 1>, boolean>>
  type test14 = Expect<Equal<EndsWith<'abc', any, number | undefined>, boolean>>
}

describe('endsWith', () => {
  const text = 'abc'

  describe('without offset', () => {
    test('should return true when text ends with search', () => {
      const result = endsWith(text, 'c')
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
    })
    test('should return false when text does not end with search', () => {
      const result = endsWith(text, 'b')
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, false>>
    })
  })

  describe('with offset', () => {
    test('should return true when offset text ends with search', () => {
      const result = endsWith(text, 'b', 2)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
    })
    test('should return true when offset text ends with search (multi-char)', () => {
      const result = endsWith(text, 'bc', 3)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
    })
    test('should return false when offset string does not end with search', () => {
      const result = endsWith(text, 'c', 1)
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, false>>
    })
  })

  describe('with bad offset', () => {
    test('should return false when the offset is negative', () => {
      const result = endsWith(text, 'a', -1)
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, false>>
    })
    test('should return true for an empty search when the offset is negative', () => {
      const result = endsWith(text, '', -1)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
    })
    test('should handle a negative offset on a long text', () => {
      const long = 'abcdefghijabcdefghijabcdefghijabcdefghijabcdefghij'
      const result = endsWith(long, 'a', -1)
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, false>>
      const empty = endsWith(long, '', -1)
      expect(empty).toEqual(true)
      type testEmpty = Expect<Equal<typeof empty, true>>
    })
    test('should return true when the end matches and offset is greater than text length', () => {
      const result = endsWith(text, 'c', 10)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
    })
    test('should treat an offset of any size past the end as the length', () => {
      const result = endsWith(text, 'c', 1000)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
      const other = endsWith(text, 'b', 5000)
      expect(other).toEqual(false)
      type testOther = Expect<Equal<typeof other, false>>
    })
  })

  describe('with a non-integer offset', () => {
    test('should truncate the offset toward zero', () => {
      const result = endsWith(text, 'b', 2.5)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
    })
    test('should return false when the truncated offset text does not end with search', () => {
      const result = endsWith(text, 'c', 2.5)
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, false>>
    })
    test('should clamp an offset past the end to the text length', () => {
      const result = endsWith(text, 'c', 3.5)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
    })
    test('should treat a negative fraction as 0', () => {
      const result = endsWith(text, 'a', -0.5)
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, false>>
    })
    test('should treat a tiny exponent offset as 0', () => {
      const result = endsWith(text, 'a', 1e-7)
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, false>>
    })
    test('should treat a huge exponent offset as the text length', () => {
      const result = endsWith(text, 'c', 1e21)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
    })
  })

  describe('with a position that may be undefined', () => {
    test('should give both results for a non-integer position or undefined', () => {
      const end = endsWith(text, 'c', undefined as 2.5 | undefined)
      expect(end).toEqual(true)
      type test1 = Expect<Equal<typeof end, boolean>>
      const truncated = endsWith(text, 'c', 2.5 as 2.5 | undefined)
      expect(truncated).toEqual(false)
      type test2 = Expect<Equal<typeof truncated, boolean>>
    })
    test('should give both results for an integer position or undefined', () => {
      const end = endsWith(text, 'b', undefined as 2 | undefined)
      expect(end).toEqual(false)
      type test1 = Expect<Equal<typeof end, boolean>>
      const sliced = endsWith(text, 'b', 2 as 2 | undefined)
      expect(sliced).toEqual(true)
      type test2 = Expect<Equal<typeof sliced, boolean>>
    })
    test('should treat an explicit undefined as no position', () => {
      const matches = endsWith(text, 'c', undefined)
      expect(matches).toEqual(true)
      type test1 = Expect<Equal<typeof matches, true>>
      const misses = endsWith(text, 'b', undefined)
      expect(misses).toEqual(false)
      type test2 = Expect<Equal<typeof misses, false>>
    })
  })

  describe('with an empty search', () => {
    test('should return true whatever the position is', () => {
      for (const position of [-1, 0, 1.5, 3, 1e21, Number.NaN]) {
        expect(text.endsWith('', position)).toEqual(true)
      }
      const position = 1.5 as number
      const result = endsWith(text, '', position)
      expect(result).toEqual(true)
      type test1 = Expect<Equal<typeof result, true>>
      const maybe = endsWith(text, '', undefined as number | undefined)
      expect(maybe).toEqual(true)
      type test2 = Expect<Equal<typeof maybe, true>>
    })
    test('should return a boolean for an any search', () => {
      const search: any = 'a'
      const result = endsWith(text, search, 1.5 as number)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, boolean>>
    })
  })

  describe('with a union of texts', () => {
    test('should check each member against its own length when an offset is given', () => {
      const short = endsWith('ab' as 'ab' | 'aba', 'a', 3)
      expect(short).toEqual(false)
      type test1 = Expect<Equal<typeof short, boolean>>
      const long = endsWith('aba' as 'ab' | 'aba', 'a', 3)
      expect(long).toEqual(true)
      type test2 = Expect<Equal<typeof long, boolean>>
    })
    test('should check each member against its own end without an offset', () => {
      const short = endsWith('ab' as 'ab' | 'abc', 'b')
      expect(short).toEqual(true)
      type test1 = Expect<Equal<typeof short, boolean>>
      const long = endsWith('abc' as 'ab' | 'abc', 'b')
      expect(long).toEqual(false)
      type test2 = Expect<Equal<typeof long, boolean>>
    })
  })

  describe('with an indirect call', () => {
    test('should accept the parameters with or without a position', () => {
      const short: Parameters<typeof endsWith> = ['abc', 'b']
      const long: Parameters<typeof endsWith> = ['abc', 'b', 2]
      expect(endsWith(...short)).toEqual(false)
      expect(endsWith(...long)).toEqual(true)
    })
    test('should return a boolean through call, apply and bind', () => {
      const viaCall = endsWith.call(undefined, 'abc', 'b')
      expect(viaCall).toEqual(false)
      type test1 = Expect<Equal<typeof viaCall, boolean>>
      const viaCallWithPosition = endsWith.call(undefined, 'abc', 'b', 2)
      expect(viaCallWithPosition).toEqual(true)
      type test2 = Expect<Equal<typeof viaCallWithPosition, boolean>>
      const viaApply = endsWith.apply(undefined, ['abc', 'b'])
      expect(viaApply).toEqual(false)
      type test3 = Expect<Equal<typeof viaApply, boolean>>
      const viaBind = endsWith.bind(undefined, 'abc')('c')
      expect(viaBind).toEqual(true)
      type test4 = Expect<Equal<typeof viaBind, boolean>>
    })
    test('should return a boolean for a spread position that may be missing', () => {
      const rest = [] as [] | [number]
      const result = endsWith('abc', 'b', ...rest)
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, boolean>>
    })
    test('should be accepted by a generic higher-order function', () => {
      const run = <A extends unknown[], R>(fn: (...args: A) => R, ...args: A) =>
        fn(...args)
      const result = run(endsWith, 'abc', 'c')
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, boolean>>
    })
  })
})

namespace GuardTypeTests {
  // keeps the members that end with the search, drops the ones that don't
  type test1 = Expect<Equal<WhenEndsWith<'abc' | 'xyz', 'c'>, 'abc'>>
  type test2 = Expect<
    Equal<WhenEndsWith<'abc' | 'xyzc' | 'def', 'c'>, 'abc' | 'xyzc'>
  >
  // a single non-matching member narrows to `never`
  type test3 = Expect<Equal<WhenEndsWith<'xyz', 'c'>, never>>
  // non-literal members can't be ruled out, so they're kept
  type test4 = Expect<Equal<WhenEndsWith<string, 'c'>, `${string}c`>>
  type test5 = Expect<Equal<WhenEndsWith<'abc', string>, 'abc'>>
  // honors the position argument
  type test6 = Expect<
    Equal<WhenEndsWith<'abcde' | 'abxde', 'd', 4>, 'abcde' | 'abxde'>
  >
  type test7 = Expect<Equal<WhenEndsWith<'abc' | 'xyz', '', -1>, 'abc' | 'xyz'>>
  type test8 = Expect<Equal<WhenEndsWith<'abc' | 'xyz', 'c', -1>, never>>
  type test9 = Expect<
    Equal<WhenEndsWith<'ab' | 'aba' | 'abab', 'a', 3>, 'aba' | 'abab'>
  >
  type test10 = Expect<
    Equal<WhenEndsWith<'abc' | 'abd' | 'xbc', 'ab', 2.5>, 'abc' | 'abd'>
  >
  type test11 = Expect<Equal<WhenEndsWith<'abc' | 'xyz', 'c', 1e21>, 'abc'>>
}

namespace NonLiteralGuardTypeTests {
  type test1 = Expect<
    Equal<WhenEndsWith<string, 'c', 2>, `${string}c${string}`>
  >
  type test2 = Expect<Equal<WhenEndsWith<string, 'c', 1e21>, `${string}c`>>
  type test3 = Expect<Equal<WhenEndsWith<string, 'c', -1>, never>>
  type test4 = Expect<Equal<WhenEndsWith<string, '', -1>, string>>
  type test5 = Expect<Equal<WhenEndsWith<string, '', number>, string>>
  type test6 = Expect<
    Equal<
      WhenEndsWith<string, 'c', 2 | undefined>,
      `${string}c` | `${string}c${string}`
    >
  >
  type test7 = Expect<
    Equal<WhenEndsWith<`x${string}`, 'yz'>, `x${string}` & `${string}yz`>
  >
  type test8 = Expect<
    Equal<WhenEndsWith<'abc' | `${string}x`, 'xx'>, `${string}xx`>
  >
  type test9 = Expect<Equal<WhenEndsWith<string, string>, string>>
  type test10 = Expect<
    Equal<WhenEndsWith<string, `ab${string}`>, `${string}ab${string}`>
  >
}

namespace GuardPatternPositionTests {
  type test1 = Expect<Equal<WhenEndsWith<string, 'c', 1e999>, `${string}c`>>
  type test2 = Expect<Equal<WhenEndsWith<string, 'c', 1.5e21>, `${string}c`>>
  type test3 = Expect<Equal<WhenEndsWith<string, 'c', 1e300>, `${string}c`>>
  type test4 = Expect<Equal<WhenEndsWith<string, 'c', 1e-7>, never>>
  type test5 = Expect<Equal<WhenEndsWith<string, 'c', -1e21>, never>>
  type test6 = Expect<
    Equal<WhenEndsWith<string, 'c', number>, `${string}c${string}`>
  >
  type test7 = Expect<
    Equal<WhenEndsWith<string, `c${string}`, 1e21>, `${string}c${string}`>
  >
  type test8 = Expect<Equal<WhenEndsWith<string, string, -1e21>, string>>
}

describe('endsWithGuard', () => {
  describe('type narrowing', () => {
    test('narrows a union to the members that end with the search', () => {
      const reportType = 'HouseCalendar' as
        | 'HouseCalendar'
        | 'SenateCalendar'
        | 'HouseFirstReading'

      if (endsWithGuard(reportType, 'Calendar')) {
        type test = Expect<
          Equal<typeof reportType, 'HouseCalendar' | 'SenateCalendar'>
        >
        expect(reportType.endsWith('Calendar')).toBe(true)
      } else {
        type test = Expect<Equal<typeof reportType, 'HouseFirstReading'>>
      }
    })
    test('keeps every member for an empty search with a negative position', () => {
      const reportType = 'HouseCalendar' as
        | 'HouseCalendar'
        | 'HouseFirstReading'

      if (endsWithGuard(reportType, '', -1)) {
        type test = Expect<
          Equal<typeof reportType, 'HouseCalendar' | 'HouseFirstReading'>
        >
        expect(reportType.endsWith('', -1)).toBe(true)
      } else {
        type test = Expect<Equal<typeof reportType, never>>
      }
    })
    test('keeps every member for an empty search with a number position', () => {
      const reportType = 'HouseCalendar' as
        | 'HouseCalendar'
        | 'HouseFirstReading'
      const position = 3 as number

      if (endsWithGuard(reportType, '', position)) {
        type test = Expect<
          Equal<typeof reportType, 'HouseCalendar' | 'HouseFirstReading'>
        >
        expect(reportType.endsWith('', position)).toBe(true)
      } else {
        type test = Expect<Equal<typeof reportType, never>>
      }
    })
    test('narrows to the plain union with a generic search', () => {
      const pick = <S extends string>(
        text: 'abc' | 'xyz',
        search: S,
        position: number
      ) => {
        if (endsWithGuard(text, search, position)) {
          switch (text) {
            case 'abc':
              return 1
            case 'xyz':
              return 2
            default: {
              const unreachable: never = text
              return unreachable
            }
          }
        }
        return 0
      }
      expect(pick('abc', 'b', 2)).toBe(1)
      expect(pick('xyz', 'b', 2)).toBe(0)
    })
    test('narrows with a non-integer position', () => {
      const reportType = 'HouseCalendar' as 'HouseCalendar' | 'SenateCalendar'

      if (endsWithGuard(reportType, 'House', 5.5)) {
        type test = Expect<Equal<typeof reportType, 'HouseCalendar'>>
        expect(reportType.endsWith('House', 5.5)).toBe(true)
      } else {
        type test = Expect<Equal<typeof reportType, 'SenateCalendar'>>
      }
    })
    test('does not narrow a member that only one case of the position matches', () => {
      const text = 'abc' as 'abc' | 'abd'
      const position = undefined as 2.5 | undefined

      if (endsWithGuard(text, 'c', position)) {
        type test = Expect<Equal<typeof text, 'abc' | 'abd'>>
        expect(text.endsWith('c', position)).toBe(true)
      } else {
        type test = Expect<Equal<typeof text, 'abc' | 'abd'>>
      }
    })
    test('treats an explicit undefined as no position', () => {
      const text = 'abc' as 'abc' | 'abd'

      if (endsWithGuard(text, 'c', undefined)) {
        type test = Expect<Equal<typeof text, 'abc'>>
        expect(text.endsWith('c', undefined)).toBe(true)
      } else {
        type test = Expect<Equal<typeof text, 'abd'>>
      }
    })
    test('checks each member against its own end without a position', () => {
      const text = 'ab' as 'ab' | 'abc'

      if (endsWithGuard(text, 'b')) {
        type test = Expect<Equal<typeof text, 'ab'>>
        expect(text.endsWith('b')).toBe(true)
      } else {
        type test = Expect<Equal<typeof text, 'abc'>>
      }
    })
  })

  describe('with a non-literal text', () => {
    test('narrows a string to the strings that end with the search', () => {
      const text = 'abc' as string
      if (endsWithGuard(text, 'c')) {
        type test = Expect<Equal<typeof text, `${string}c`>>
        expect(text).toBe('abc')
      } else {
        type test = Expect<Equal<typeof text, string>>
        throw new Error('expected abc to end with c')
      }
    })
    test('keeps a string whole in the else branch', () => {
      const text = 'abc' as string
      if (endsWithGuard(text, 'c', 2)) {
        type test = Expect<Equal<typeof text, `${string}c${string}`>>
        throw new Error('expected abc not to end with c at 2')
      } else {
        type test = Expect<Equal<typeof text, string>>
        expect(text).toBe('abc')
      }
    })
    test('narrows a template member and keeps it in the else branch', () => {
      const text = 'id-1' as 'none' | `id-${string}`
      if (endsWithGuard(text, 'e')) {
        type test = Expect<
          Equal<typeof text, 'none' | (`id-${string}` & `${string}e`)>
        >
        throw new Error('expected id-1 not to end with e')
      } else {
        type test = Expect<Equal<typeof text, `id-${string}`>>
        expect(text).toBe('id-1')
      }
    })
  })

  describe('when narrowing would be wrong in a branch', () => {
    test('does not narrow with a non-literal search', () => {
      const text = 'abc' as string
      const search = 'x' as string
      const result = endsWithGuard(text, search)
      type test = Expect<Equal<typeof result, boolean>>
      expect(result).toBe(false)
      if (endsWithGuard(text, search)) {
        type test = Expect<Equal<typeof text, string>>
        throw new Error('expected abc not to end with x')
      } else {
        type test = Expect<Equal<typeof text, string>>
        expect(text).toBe('abc')
      }
    })
    test('does not narrow a literal with a non-literal position', () => {
      const text = 'abc' as 'abc' | 'xyz'
      const position = 2 as number
      if (endsWithGuard(text, 'c', position)) {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
        throw new Error('expected abc not to end with c at 2')
      } else {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
        expect(text).toBe('abc')
      }
    })
    test('does not narrow a member that only some of the searches match', () => {
      const text = 'abc' as 'abc' | 'bcd'
      const search = 'c' as 'c' | 'x'
      if (endsWithGuard(text, search)) {
        type test = Expect<Equal<typeof text, 'abc' | 'bcd'>>
        expect(text).toBe('abc')
      } else {
        type test = Expect<Equal<typeof text, 'abc' | 'bcd'>>
        throw new Error('expected abc to end with c')
      }
    })
    test('does not narrow a member that has no narrower type', () => {
      const text = 'abc' as `${string}c${string}`
      if (endsWithGuard(text, 'c', 2)) {
        type test = Expect<Equal<typeof text, `${string}c${string}`>>
        throw new Error('expected abc not to end with c at 2')
      } else {
        type test = Expect<Equal<typeof text, `${string}c${string}`>>
        expect(text).toBe('abc')
      }
    })
  })

  describe('with a long text', () => {
    test('narrows a 43-character literal with a position', () => {
      const text = 'abcdefghij'.repeat(4).concat('abd') as
        | 'abcdefghijabcdefghijabcdefghijabcdefghijabd'
        | 'abcdefghijabcdefghijabcdefghijabcdefghijabz'
      if (endsWithGuard(text, 'j', 20)) {
        type test = Expect<
          Equal<
            typeof text,
            | 'abcdefghijabcdefghijabcdefghijabcdefghijabd'
            | 'abcdefghijabcdefghijabcdefghijabcdefghijabz'
          >
        >
        expect(text.endsWith('j', 20)).toBe(true)
      } else {
        type test = Expect<Equal<typeof text, never>>
        throw new Error('expected the text to end with j at 20')
      }
    })
    test('narrows a 50-character literal with a negative position', () => {
      const text = 'abcdefghij'.repeat(5) as
        | 'abcdefghijabcdefghijabcdefghijabcdefghijabcdefghij'
        | 'zbcdefghijabcdefghijabcdefghijabcdefghijabcdefghiz'
      if (endsWithGuard(text, 'j', -1)) {
        type test = Expect<Equal<typeof text, never>>
        throw new Error('expected no match with a negative position')
      } else {
        type test = Expect<
          Equal<
            typeof text,
            | 'abcdefghijabcdefghijabcdefghijabcdefghijabcdefghij'
            | 'zbcdefghijabcdefghijabcdefghijabcdefghijabcdefghiz'
          >
        >
        expect(text.endsWith('j', -1)).toBe(false)
      }
      if (!endsWithGuard(text, '', -1)) {
        throw new Error('expected an empty search to match')
      }
      type test = Expect<
        Equal<
          typeof text,
          | 'abcdefghijabcdefghijabcdefghijabcdefghijabcdefghij'
          | 'zbcdefghijabcdefghijabcdefghijabcdefghijabcdefghiz'
        >
      >
      expect(text.endsWith('', -1)).toBe(true)
    })
    test('narrows a 44-character literal with a position that may be undefined', () => {
      const text = 'abcdefghij'.repeat(4).concat('abcj') as
        | 'abcdefghijabcdefghijabcdefghijabcdefghijabcj'
        | 'bcdefghijabcdefghijabcdefghijabcdefghijabcdz'
      const position = 20 as 20 | undefined
      if (endsWithGuard(text, 'j', position)) {
        type test = Expect<
          Equal<typeof text, 'abcdefghijabcdefghijabcdefghijabcdefghijabcj'>
        >
        expect(text.endsWith('j', position)).toBe(true)
      } else {
        type test = Expect<
          Equal<typeof text, 'bcdefghijabcdefghijabcdefghijabcdefghijabcdz'>
        >
        throw new Error('expected the text to end with j at 20')
      }
    })
  })

  describe('in a generic function', () => {
    test('narrows to the deferred filter', () => {
      const check = <X extends string>(text: X) => {
        if (endsWithGuard(text, 'c')) {
          type test = Expect<Equal<typeof text, WhenEndsWith<X, 'c'>>>
          return true
        }
        type test = Expect<Equal<typeof text, X>>
        return false
      }
      expect(check('abc')).toBe(true)
      expect(check('xyz')).toBe(false)
    })
    test('narrows to the plain union with a generic search and no position', () => {
      const pick = <S extends string>(text: 'abc' | 'xyz', search: S) => {
        if (endsWithGuard(text, search)) {
          switch (text) {
            case 'abc':
              return 1
            case 'xyz':
              return 2
            default: {
              const unreachable: never = text
              return unreachable
            }
          }
        }
        return 0
      }
      expect(pick('abc', 'c')).toBe(1)
      expect(pick('xyz', 'z')).toBe(2)
      expect(pick('xyz', 'c')).toBe(0)
    })
  })

  describe('runtime behavior', () => {
    const text = 'abc'

    test('returns a plain boolean (narrowing trades away the literal)', () => {
      const result = endsWithGuard(text, 'c')
      type test = Expect<Equal<typeof result, boolean>>
      expect(result).toBe(true)
    })
    test('returns false when text does not end with search', () => {
      expect(endsWithGuard(text, 'b')).toBe(false)
    })
    test('honors the position argument', () => {
      expect(endsWithGuard(text, 'b', 2)).toBe(true)
    })
    test('returns true for an empty search with a negative position', () => {
      expect(endsWithGuard(text, '', -1)).toBe(true)
    })
    test('narrows with a position of any size', () => {
      const value = 'abc' as 'abc' | 'xyz'
      if (endsWithGuard(value, 'c', 1000)) {
        type test = Expect<Equal<typeof value, 'abc'>>
        expect(value).toBe('abc')
      } else {
        type test = Expect<Equal<typeof value, 'xyz'>>
        throw new Error('expected abc to end with c at 1000')
      }
      const other = 'abc' as 'abc' | 'xyz'
      if (endsWithGuard(other, 'z', 5000)) {
        type test = Expect<Equal<typeof other, 'xyz'>>
        throw new Error('expected abc not to end with z at 5000')
      } else {
        type test = Expect<Equal<typeof other, 'abc'>>
        expect(other).toBe('abc')
      }
    })
  })

  describe('indirect calls', () => {
    test('accepts the parameters with or without a position', () => {
      const short: Parameters<typeof endsWithGuard> = ['abc', 'c']
      const long: Parameters<typeof endsWithGuard> = ['abc', 'b', 2]
      expect(endsWithGuard(...short)).toBe(true)
      expect(endsWithGuard(...long)).toBe(true)
    })
    test('returns a plain boolean through call', () => {
      const viaCall = endsWithGuard.call(undefined, 'abc', 'c')
      expect(viaCall).toBe(true)
      type test1 = Expect<Equal<typeof viaCall, boolean>>
      const viaCallWithPosition = endsWithGuard.call(undefined, 'abc', 'c', 2)
      expect(viaCallWithPosition).toBe(false)
      type test2 = Expect<Equal<typeof viaCallWithPosition, boolean>>
    })
    test('returns a plain boolean for a spread position that may be missing', () => {
      const rest = [] as [] | [number]
      const result = endsWithGuard('abc', 'c', ...rest)
      expect(result).toBe(true)
      type test = Expect<Equal<typeof result, boolean>>
    })
  })
})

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

namespace EnumPositionTypeTests {
  type test1 = Expect<Equal<EndsWith<'abc', 'b', Offset.Two>, true>>
  type test2 = Expect<Equal<EndsWith<'abc', 'c', Offset.Two>, false>>
  type test3 = Expect<
    Equal<EndsWith<'abc', 'a', NegativeOffset.MinusOne>, false>
  >
  type test4 = Expect<Equal<EndsWith<'abc', '', NegativeOffset.MinusOne>, true>>
  type test5 = Expect<
    Equal<EndsWith<'abc', 'a', FractionalOffset.OneAndHalf>, true>
  >
  type test7 = Expect<Equal<EndsWith<'abc', 'b', Offset>, boolean>>
  type test8 = Expect<Equal<EndsWith<'abc', 'x', Offset>, false>>
  type test9 = Expect<Equal<EndsWith<'abc', 'c', Offset.Two | 5>, boolean>>
  type test10 = Expect<
    Equal<EndsWith<'abc', 'b', Offset.Two | undefined>, boolean>
  >
  type test11 = Expect<
    Equal<EndsWith<'abc', 'b', ComputedOffset.Length>, boolean>
  >
  type test12 = Expect<
    Equal<WhenEndsWith<'abc' | 'abx' | 'xyz', 'b', Offset.Two>, 'abc' | 'abx'>
  >
  type test13 = Expect<
    Equal<WhenEndsWith<string, 'c', NegativeOffset.MinusOne>, never>
  >
}

describe('endsWith with a numeric enum position', () => {
  test('should resolve the member as its value', () => {
    const result = endsWith('abc', 'b', Offset.Two)
    expect(result).toBe(true)
    type test = Expect<Equal<typeof result, true>>
  })

  test('should narrow with endsWithGuard', () => {
    const text = 'abc' as 'abc' | 'abx' | 'xyz'
    if (endsWithGuard(text, 'b', Offset.Two)) {
      type test = Expect<Equal<typeof text, 'abc' | 'abx'>>
      expect(text).toBe('abc')
    } else {
      type test = Expect<Equal<typeof text, 'xyz'>>
    }
  })
})

type Index = number & { __brand: 'Index' }
type Long = 'abcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghij'

namespace BrandedPositionTypeTests {
  type test1 = Expect<Equal<EndsWith<Long, 'j', Index>, boolean>>
  type test2 = Expect<Equal<EndsWith<Long, 'x', Index>, boolean>>
  type test3 = Expect<Equal<EndsWith<Long, 'j', Index | 2>, boolean>>
  type test4 = Expect<
    Equal<EndsWith<Long, 'j', 1 & { __brand: 'Index' }>, boolean>
  >
  type test5 = Expect<
    Equal<WhenEndsWith<Long | 'xyz', 'j', Index>, Long | 'xyz'>
  >
}

describe('endsWith with a branded number position', () => {
  const long: Long =
    'abcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghij'

  test('should type the result as with a number', () => {
    const result = endsWith(long, 'j', 11 as Index)
    expect(result).toBe(false)
    type test = Expect<Equal<typeof result, boolean>>
  })

  test('should narrow with endsWithGuard as with a number', () => {
    const text = long as Long | 'xyz'
    if (endsWithGuard(text, 'j', 10 as Index)) {
      type test = Expect<Equal<typeof text, Long | 'xyz'>>
      expect(text).toBe(long)
    } else {
      type test = Expect<Equal<typeof text, Long | 'xyz'>>
    }
  })
})
