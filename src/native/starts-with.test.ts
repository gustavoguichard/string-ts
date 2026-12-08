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

namespace PositionTypeTests {
  type test1 = Expect<Equal<StartsWith<'abc', 'a', -1>, true>>
  type test2 = Expect<Equal<StartsWith<'abc', 'b', -1>, false>>
  type test3 = Expect<Equal<StartsWith<'abc', 'a', 3>, false>>
  type test4 = Expect<Equal<StartsWith<'abc', '', 3>, true>>
  type test5 = Expect<Equal<StartsWith<'abc', '', 10>, true>>
  type test6 = Expect<Equal<StartsWith<'ab', 'a', -1 | 2>, boolean>>
  type test7 = Expect<Equal<StartsWith<'ab', 'a', -1 | -2>, true>>
  type test8 = Expect<Equal<StartsWith<'abc', 'b', 1 | 2>, boolean>>
  type test9 = Expect<Equal<StartsWith<'abc', 'c', 2 | 9>, boolean>>
  type test10 = Expect<Equal<StartsWith<'abc', 'x', -1 | 1>, false>>
  type test11 = Expect<Equal<StartsWith<'abc', 'b', 1.5>, true>>
  type test12 = Expect<Equal<StartsWith<'abc', 'a', 0.5>, true>>
  type test13 = Expect<Equal<StartsWith<'abc', 'a', -0.5>, true>>
  type test14 = Expect<Equal<StartsWith<'abc', 'a', -1.5>, true>>
  type test15 = Expect<Equal<StartsWith<'abc', 'c', 2.7>, true>>
  type test16 = Expect<Equal<StartsWith<'abc', 'b', 2.7>, false>>
  type test17 = Expect<Equal<StartsWith<'abc', 'a', 9.5>, false>>
  type test18 = Expect<Equal<StartsWith<'abc', '', 9.5>, true>>
  type test19 = Expect<Equal<StartsWith<'abc', 'b', 1 | 1.5>, true>>
  type test20 = Expect<Equal<StartsWith<'abc', 'a', 0.5 | 1.5>, boolean>>
  type test21 = Expect<Equal<StartsWith<'abc', 'a', 1e-7>, true>>
  type test22 = Expect<Equal<StartsWith<'abc', 'a', 1e21>, false>>
  type test23 = Expect<Equal<StartsWith<'abc', '', 1e21>, true>>
  type test24 = Expect<Equal<StartsWith<'abc', 'a', 1e999>, false>>
  type test25 = Expect<Equal<StartsWith<'abc', 'a', -1e999>, true>>
  type test26 = Expect<Equal<StartsWith<'abc' | 'xbc', 'b', 1.5>, true>>
  type test27 = Expect<Equal<StartsWith<'ab' | 'abc', 'c', 2.5>, boolean>>
  type test28 = Expect<Equal<StartsWith<`abc${string}`, 'b', 1.5>, true>>
  type test29 = Expect<Equal<StartsWith<string, 'a', 1e21>, false>>
  type test30 = Expect<Equal<StartsWith<string, '', 1e21>, true>>
  type test31 = Expect<Equal<StartsWith<`abc${string}`, 'a', 1e21>, false>>
  type test32 = Expect<Equal<StartsWith<string, 'a', 1e999>, false>>
  type test33 = Expect<Equal<StartsWith<string, 'a', 0.5>, boolean>>
  type test34 = Expect<Equal<StartsWith<string, 'a', 0.000001>, boolean>>
  type test35 = Expect<Equal<StartsWith<string, 'a', 0.9>, boolean>>
  type test36 = Expect<Equal<StartsWith<Uppercase<string>, 'A', 0.9>, boolean>>
  type test37 = Expect<Equal<StartsWith<`abc${string}`, 'a', 0.5>, true>>
  type test38 = Expect<Equal<StartsWith<`abc${string}`, 'x', 3.5>, boolean>>
  type test39 = Expect<Equal<StartsWith<`abc${string}`, 'a', 3.5>, boolean>>
  type test40 = Expect<Equal<StartsWith<`abc${string}`, 'x', 3 | 3.5>, boolean>>
}

namespace LargePositionTypeTests {
  type test1 = Expect<Equal<StartsWith<'abc', 'a', 1000>, false>>
  type test2 = Expect<Equal<StartsWith<'abc', '', 1000>, true>>
  type test3 = Expect<Equal<StartsWith<'abc', 'a', 5000>, false>>
  type test4 = Expect<Equal<StartsWith<'abc', '', 5000>, true>>
  type test5 = Expect<Equal<StartsWith<'abc', 'a', -1000>, true>>
  type test6 = Expect<Equal<StartsWith<'abc', 'b', -5000>, false>>
}

namespace EmptySearchTypeTests {
  type test1 = Expect<Equal<StartsWith<'abc', '', number>, true>>
  type test2 = Expect<Equal<StartsWith<'', '', number>, true>>
  type test3 = Expect<Equal<StartsWith<'ab' | 'abc', '', number>, true>>
  type test4 = Expect<Equal<StartsWith<string, '', number>, true>>
  type test5 = Expect<Equal<StartsWith<`a${string}`, '', number>, true>>
  type test6 = Expect<Equal<StartsWith<'abc', '' | 'a', number>, boolean>>
  type test7 = Expect<Equal<StartsWith<'abc', string, number>, boolean>>
  type test8 = Expect<
    Equal<WhenStartsWith<'abc' | 'xyz', '', number>, 'abc' | 'xyz'>
  >
  type test9 = Expect<Equal<StartsWith<'abc', any>, boolean>>
  type test10 = Expect<Equal<StartsWith<'abc', any, number>, boolean>>
  type test11 = Expect<Equal<StartsWith<'abc', any, 1>, boolean>>
}

namespace FallbackTypeTests {
  type test1 = Expect<
    Equal<
      Parameters<typeof startsWith>,
      [text: string, search: string, position?: number]
    >
  >
  type test2 = Expect<
    Equal<
      Parameters<typeof startsWithGuard>,
      [text: string, search: string, position?: number]
    >
  >
  type test3 = Expect<Equal<ReturnType<typeof startsWith>, boolean>>
  type test4 = Expect<Equal<ReturnType<typeof startsWithGuard>, boolean>>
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
    test('should handle an offset of any size', () => {
      const result = startsWith(text, 'a', 1000)
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, false>>
      const empty = startsWith(text, '', 5000)
      expect(empty).toEqual(true)
      type testEmpty = Expect<Equal<typeof empty, true>>
    })
  })

  describe('with a union of positions', () => {
    test('should resolve each position on its own', () => {
      const position = -1 as -1 | 2
      const result = startsWith('ab', 'a', position)
      expect(result).toEqual(true)
      const atTwo = startsWith('ab', 'a', 2)
      expect(atTwo).toEqual(false)
      type test = Expect<Equal<typeof result, boolean>>
      type test2 = Expect<Equal<typeof atTwo, false>>
    })
    test('should return true when every position matches', () => {
      const position = -1 as -1 | -2
      const result = startsWith('ab', 'a', position)
      expect(result).toEqual(true)
      const atMinusTwo = startsWith('ab', 'a', -2)
      expect(atMinusTwo).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
      type test2 = Expect<Equal<typeof atMinusTwo, true>>
    })
  })

  describe('with a non-integer offset', () => {
    test('should truncate a fraction toward zero', () => {
      const result = startsWith(text, 'b', 1.5)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
    })
    test('should truncate a fraction below one to zero', () => {
      const result = startsWith(text, 'a', 0.5)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
    })
    test('should treat a negative fraction as zero', () => {
      const result = startsWith(text, 'a', -0.5)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
    })
    test('should return false when the truncated offset does not match', () => {
      const result = startsWith(text, 'b', 2.7)
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, false>>
    })
    test('should truncate a tiny exponent to zero', () => {
      const result = startsWith(text, 'a', 1e-7)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
    })
    test('should only match an empty search past a huge exponent', () => {
      const result = startsWith(text, 'a', 1e21)
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, false>>
      const empty = startsWith(text, '', 1e21)
      expect(empty).toEqual(true)
      type test2 = Expect<Equal<typeof empty, true>>
    })
    test('should only match an empty search past an infinite offset', () => {
      const result = startsWith(text, 'a', Infinity as 1e999)
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, false>>
    })
  })

  describe('with a position that may be undefined', () => {
    test('should cover both a missing and a given fraction', () => {
      const position = undefined as 1.5 | undefined
      const result = startsWith(text, 'b', position)
      expect(result).toEqual(false)
      const atPosition = startsWith(text, 'b', 1.5)
      expect(atPosition).toEqual(true)
      type test = Expect<Equal<typeof result, boolean>>
      type test2 = Expect<Equal<typeof atPosition, true>>
    })
    test('should cover both a missing and a given integer', () => {
      const position = 2 as 2 | undefined
      const result = startsWith(text, 'c', position)
      expect(result).toEqual(true)
      const missing = startsWith(text, 'c', undefined)
      expect(missing).toEqual(false)
      type test = Expect<Equal<typeof result, boolean>>
      type test2 = Expect<Equal<typeof missing, false>>
    })
    test('should keep a literal when both cases agree', () => {
      const position = undefined as 1 | undefined
      const result = startsWith('aa', 'a', position)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
    })
    test('should treat an explicit undefined as 0', () => {
      const result = startsWith(text, 'a', undefined)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
    })
    test('should treat a missing position as 0', () => {
      const result = startsWith(text, 'b')
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, false>>
    })
  })

  describe('with an empty search', () => {
    test('should return true whatever the position is', () => {
      for (const position of [-1, 0, 1.5, 3, 1e21, Number.NaN]) {
        expect(text.startsWith('', position)).toEqual(true)
      }
      const position = 1.5 as number
      const result = startsWith(text, '', position)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
      const maybe = startsWith(text, '', undefined as number | undefined)
      expect(maybe).toEqual(true)
      type test2 = Expect<Equal<typeof maybe, true>>
    })
    test('should return a boolean for an any search', () => {
      const search: any = 'b'
      const result = startsWith(text, search, 1.5 as number)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, boolean>>
      const unset = startsWith(text, search)
      expect(unset).toEqual(false)
      type test2 = Expect<Equal<typeof unset, boolean>>
    })
  })

  describe('when called indirectly', () => {
    test('should accept two arguments as its parameters', () => {
      const args: Parameters<typeof startsWith> = ['abc', 'b']
      const result = startsWith(...args)
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, boolean>>
    })
    test('should accept call with two arguments', () => {
      const result = startsWith.call(undefined, 'abc', 'b')
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, boolean>>
    })
    test('should accept call with three arguments', () => {
      const result = startsWith.call(undefined, 'abc', 'b', 1)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, boolean>>
    })
    test('should accept apply', () => {
      const result = startsWith.apply(undefined, ['abc', 'b'])
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, boolean>>
    })
    test('should accept bind', () => {
      const result = startsWith.bind(undefined, 'abc')('b')
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, boolean>>
    })
    test('should accept a spread position that may be missing', () => {
      const rest = [1] as [] | [number]
      const result = startsWith('abc', 'b', ...rest)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, boolean>>
    })
    test('should be accepted by a generic higher-order function', () => {
      const run = <A extends unknown[], R>(fn: (...args: A) => R, ...args: A) =>
        fn(...args)
      const result = run(startsWith, 'abc', 'b')
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, boolean>>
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
  type test7 = Expect<Equal<WhenStartsWith<'ab' | 'xb', 'a', -1 | 2>, 'ab'>>
  type test8 = Expect<
    Equal<WhenStartsWith<'abc' | 'xbc' | 'xyz', 'b', 1.5>, 'abc' | 'xbc'>
  >
  type test9 = Expect<Equal<WhenStartsWith<'abc' | 'xyz', 'a', -0.5>, 'abc'>>
  type test10 = Expect<Equal<WhenStartsWith<string, 'a', 0.5>, `a${string}`>>
  type test11 = Expect<
    Equal<
      WhenStartsWith<Uppercase<string>, 'A', 0.9>,
      Uppercase<string> & `A${string}`
    >
  >
}

namespace NonLiteralGuardTypeTests {
  type test1 = Expect<
    Equal<WhenStartsWith<string, 'a', 1>, `${string}a${string}`>
  >
  type test2 = Expect<Equal<WhenStartsWith<`x${string}`, 'xy'>, `xy${string}`>>
  type test3 = Expect<
    Equal<WhenStartsWith<'abc' | `x${string}`, 'xy'>, `xy${string}`>
  >
  type test4 = Expect<
    Equal<WhenStartsWith<string, 'a' | 'b'>, `a${string}` | `b${string}`>
  >
  type test5 = Expect<
    Equal<
      WhenStartsWith<string, 'a', 0 | 2>,
      `a${string}` | `${string}a${string}`
    >
  >
  type test6 = Expect<
    Equal<WhenStartsWith<string, `ab${string}`>, `ab${string}`>
  >
  type test7 = Expect<Equal<WhenStartsWith<string, 'a', 1e21>, never>>
  type test8 = Expect<Equal<WhenStartsWith<string, ''>, string>>
  type test9 = Expect<Equal<WhenStartsWith<string, '', number>, string>>
  type test10 = Expect<Equal<WhenStartsWith<string, string>, string>>
  type test11 = Expect<
    Equal<WhenStartsWith<`${string}a${string}`, 'a', 1>, `${string}a${string}`>
  >
}

namespace GuardPatternPositionTests {
  type test1 = Expect<Equal<WhenStartsWith<string, 'a', -0>, `a${string}`>>
  type test2 = Expect<Equal<WhenStartsWith<string, 'a', -1>, `a${string}`>>
  type test3 = Expect<Equal<WhenStartsWith<string, 'a', -1e21>, `a${string}`>>
  type test4 = Expect<Equal<WhenStartsWith<string, 'a', -1e999>, `a${string}`>>
  type test5 = Expect<Equal<WhenStartsWith<string, 'a', 1e-7>, `a${string}`>>
  type test6 = Expect<Equal<WhenStartsWith<string, 'a', 0.999>, `a${string}`>>
  type test7 = Expect<
    Equal<WhenStartsWith<string, 'a', 1.5>, `${string}a${string}`>
  >
  type test8 = Expect<
    Equal<WhenStartsWith<string, 'a', number>, `${string}a${string}`>
  >
  type test9 = Expect<Equal<WhenStartsWith<string, 'a', 1e999>, never>>
  type test10 = Expect<
    Equal<WhenStartsWith<string, `a${string}`, -1>, `a${string}`>
  >
  type test11 = Expect<
    Equal<WhenStartsWith<string, `a${string}`, 2>, `${string}a${string}`>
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
    test('narrows with a position of any size', () => {
      const value = 'abc' as 'abc' | 'xyz'
      if (startsWithGuard(value, 'a', 1000)) {
        type test = Expect<Equal<typeof value, never>>
        throw new Error('expected no match past the end')
      } else {
        type test = Expect<Equal<typeof value, 'abc' | 'xyz'>>
        expect(value).toBe('abc')
      }
      if (!startsWithGuard(value, '', 5000)) {
        throw new Error('expected an empty search to match past the end')
      }
      type test = Expect<Equal<typeof value, 'abc' | 'xyz'>>
      expect(value).toBe('abc')
    })
    test('narrows with a non-integer position', () => {
      const value = 'abc' as 'abc' | 'xyz'
      if (startsWithGuard(value, 'b', 1.5)) {
        type test = Expect<Equal<typeof value, 'abc'>>
        expect(value).toBe('abc')
      } else {
        throw new Error('expected abc to start with b at 1.5')
      }
    })
    test('narrows to the plain union with a generic search', () => {
      const pick = <S extends string>(value: 'abc' | 'xyz', search: S) => {
        if (startsWithGuard(value, search)) {
          switch (value) {
            case 'abc':
              return 1
            case 'xyz':
              return 2
            default: {
              const unreachable: never = value
              return unreachable
            }
          }
        }
        return 0
      }
      const pickAt = <S extends string>(
        value: 'abc' | 'xyz',
        search: S,
        position: number
      ) => {
        if (startsWithGuard(value, search, position)) {
          switch (value) {
            case 'abc':
              return 1
            case 'xyz':
              return 2
            default: {
              const unreachable: never = value
              return unreachable
            }
          }
        }
        return 0
      }
      expect(pick('abc', 'a')).toBe(1)
      expect(pick('xyz', 'a')).toBe(0)
      expect(pickAt('abc', 'b', 1)).toBe(1)
      expect(pickAt('xyz', 'b', 1)).toBe(0)
    })
    test('keeps every member for an empty search with a number position', () => {
      const value = 'abc' as 'abc' | 'xyz'
      const position = 3 as number
      if (startsWithGuard(value, '', position)) {
        type test = Expect<Equal<typeof value, 'abc' | 'xyz'>>
        expect(value.startsWith('', position)).toBe(true)
      } else {
        type test = Expect<Equal<typeof value, never>>
        throw new Error('expected an empty search to match')
      }
    })
    test('keeps the members a missing position can match', () => {
      const value = 'ba' as 'ab' | 'ba'
      const position = undefined as 1 | undefined
      if (startsWithGuard(value, 'b', position)) {
        type test = Expect<Equal<typeof value, 'ab' | 'ba'>>
        expect(value).toBe('ba')
      } else {
        throw new Error('expected ba to start with b at 0')
      }
    })
    test('does not narrow a member that only one case of the position matches', () => {
      const value = 'abc' as 'abc' | 'bcd'
      const position = 2 as 2 | undefined
      if (startsWithGuard(value, 'c', position)) {
        type test = Expect<Equal<typeof value, 'abc' | 'bcd'>>
        expect(value).toBe('abc')
      } else {
        type test = Expect<Equal<typeof value, 'abc' | 'bcd'>>
        throw new Error('expected abc to start with c at 2')
      }
    })
    test('leaves the members no position can match in the else branch', () => {
      const value = 'xy' as 'aa' | 'xy'
      const position = undefined as 1 | undefined
      if (startsWithGuard(value, 'a', position)) {
        throw new Error('expected xy not to start with a')
      } else {
        type test = Expect<Equal<typeof value, 'xy'>>
        expect(value).toBe('xy')
      }
    })
    test('accepts two arguments as its parameters', () => {
      const args: Parameters<typeof startsWithGuard> = ['abc', 'b']
      const result = startsWithGuard(...args)
      expect(result).toBe(false)
      type test = Expect<Equal<typeof result, boolean>>
    })
    test('accepts call with two and with three arguments', () => {
      const two = startsWithGuard.call(undefined, 'abc', 'b')
      const three = startsWithGuard.call(undefined, 'abc', 'b', 1)
      expect(two).toBe(false)
      expect(three).toBe(true)
      type test = Expect<Equal<typeof two, boolean>>
      type test2 = Expect<Equal<typeof three, boolean>>
    })
    test('accepts a spread position that may be missing', () => {
      const value = 'abc' as 'abc' | 'xyz'
      const rest = [1] as [] | [number]
      const result = startsWithGuard(value, 'b', ...rest)
      expect(result).toBe(true)
      type test = Expect<Equal<typeof result, boolean>>
      type test2 = Expect<Equal<typeof value, 'abc' | 'xyz'>>
    })
    test('treats an explicit undefined as 0', () => {
      const value = 'ba' as 'ab' | 'ba'
      if (startsWithGuard(value, 'b', undefined)) {
        type test = Expect<Equal<typeof value, 'ba'>>
        expect(value).toBe('ba')
      } else {
        type test = Expect<Equal<typeof value, 'ab'>>
        throw new Error('expected ba to start with b')
      }
    })
  })

  describe('with a non-literal text', () => {
    test('narrows a string to the strings that start with the search', () => {
      const text = 'abc' as string
      if (startsWithGuard(text, 'a')) {
        type test = Expect<Equal<typeof text, `a${string}`>>
        expect(text).toBe('abc')
      } else {
        type test = Expect<Equal<typeof text, string>>
        throw new Error('expected abc to start with a')
      }
    })
    test('keeps a string whole in the else branch', () => {
      const text = 'xyz' as string
      if (startsWithGuard(text, 'a')) {
        type test = Expect<Equal<typeof text, `a${string}`>>
        throw new Error('expected xyz not to start with a')
      } else {
        type test = Expect<Equal<typeof text, string>>
        expect(text).toBe('xyz')
      }
    })
    test('narrows a string to the strings that contain the search with a position', () => {
      const text = 'xbc' as string
      if (startsWithGuard(text, 'b', 1)) {
        type test = Expect<Equal<typeof text, `${string}b${string}`>>
        expect(text).toBe('xbc')
      } else {
        type test = Expect<Equal<typeof text, string>>
        throw new Error('expected xbc to start with b at 1')
      }
    })
    test('keeps a template member that may fail in the else branch', () => {
      const text = 'id-2' as 'none' | `id-${string}`
      if (startsWithGuard(text, 'id-1')) {
        type test = Expect<Equal<typeof text, `id-1${string}`>>
        throw new Error('expected id-2 not to start with id-1')
      } else {
        type test = Expect<Equal<typeof text, 'none' | `id-${string}`>>
        expect(text).toBe('id-2')
      }
    })
    test('narrows a template to the strings of it that start with the search', () => {
      const text = 'ab' as `${string}b${string}`
      if (startsWithGuard(text, 'b')) {
        type test = Expect<Equal<typeof text, `b${string}`>>
        throw new Error('expected ab not to start with b')
      } else {
        type test = Expect<Equal<typeof text, `${string}b${string}`>>
        expect(text).toBe('ab')
      }
    })
    test('keeps every member for an empty search', () => {
      const text = 'abc' as string
      const position = 9 as number
      if (startsWithGuard(text, '', position)) {
        type test = Expect<Equal<typeof text, string>>
        expect(text).toBe('abc')
      } else {
        type test = Expect<Equal<typeof text, never>>
        throw new Error('expected an empty search to match')
      }
    })
  })

  describe('when narrowing would be wrong in a branch', () => {
    test('does not narrow with a non-literal search', () => {
      const text = 'abc' as string
      const search = 'x' as string
      const result = startsWithGuard(text, search)
      type test = Expect<Equal<typeof result, boolean>>
      expect(result).toBe(false)
      if (startsWithGuard(text, search)) {
        type test = Expect<Equal<typeof text, string>>
        throw new Error('expected abc not to start with x')
      } else {
        type test = Expect<Equal<typeof text, string>>
        expect(text).toBe('abc')
      }
    })
    test('does not narrow a literal with a non-literal position', () => {
      const text = 'abc' as 'abc' | 'xyz'
      const position = 2 as number
      if (startsWithGuard(text, 'b', position)) {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
        throw new Error('expected abc not to start with b at 2')
      } else {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
        expect(text).toBe('abc')
      }
    })
    test('does not narrow a member that only some of the searches match', () => {
      const text = 'abc' as 'abc' | 'bcd'
      const search = 'a' as 'a' | 'x'
      if (startsWithGuard(text, search)) {
        type test = Expect<Equal<typeof text, 'abc' | 'bcd'>>
        expect(text).toBe('abc')
      } else {
        type test = Expect<Equal<typeof text, 'abc' | 'bcd'>>
        throw new Error('expected abc to start with a')
      }
    })
    test('does not narrow a member that has no narrower type', () => {
      const text = 'ab' as `${string}b${string}`
      if (startsWithGuard(text, 'b', 1)) {
        type test = Expect<Equal<typeof text, `${string}b${string}`>>
        expect(text).toBe('ab')
      } else {
        type test = Expect<Equal<typeof text, `${string}b${string}`>>
        throw new Error('expected ab to start with b at 1')
      }
    })
  })

  describe('in a generic function', () => {
    test('narrows to the deferred filter', () => {
      const check = <X extends string>(text: X) => {
        if (startsWithGuard(text, 'a')) {
          type test = Expect<Equal<typeof text, WhenStartsWith<X, 'a'>>>
          return true
        }
        type test = Expect<Equal<typeof text, X>>
        return false
      }
      expect(check('abc')).toBe(true)
      expect(check('xyz')).toBe(false)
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
  type test1 = Expect<Equal<StartsWith<'abc', 'b', Offset.One>, true>>
  type test2 = Expect<Equal<StartsWith<'abc', 'a', Offset.One>, false>>
  type test3 = Expect<Equal<StartsWith<'abc', 'a', Offset.Zero>, true>>
  type test4 = Expect<
    Equal<StartsWith<'abc', 'a', NegativeOffset.MinusOne>, true>
  >
  type test5 = Expect<
    Equal<StartsWith<'abc', 'b', FractionalOffset.OneAndHalf>, true>
  >
  type test7 = Expect<Equal<StartsWith<'abc', 'b', Offset>, boolean>>
  type test8 = Expect<Equal<StartsWith<'abc', 'x', Offset>, false>>
  type test9 = Expect<Equal<StartsWith<'abc', 'c', Offset.Two | 5>, boolean>>
  type test10 = Expect<
    Equal<StartsWith<'abc', 'b', ComputedOffset.Length>, boolean>
  >
  type test11 = Expect<
    Equal<WhenStartsWith<'abc' | 'xbc' | 'xyz', 'b', Offset.One>, 'abc' | 'xbc'>
  >
  type test12 = Expect<
    Equal<WhenStartsWith<string, 'a', NegativeOffset.MinusOne>, `a${string}`>
  >
  type test13 = Expect<
    Equal<WhenStartsWith<string, 'a', Offset.One>, `${string}a${string}`>
  >
  type test14 = Expect<
    Equal<
      WhenStartsWith<'abc' | 'xyz', 'a', ComputedOffset.Length>,
      'abc' | 'xyz'
    >
  >
}

describe('startsWith with a numeric enum position', () => {
  test('should resolve the member as its value', () => {
    const result = startsWith('abc', 'b', Offset.One)
    expect(result).toBe(true)
    type test = Expect<Equal<typeof result, true>>
  })

  test('should narrow with startsWithGuard', () => {
    const text = 'abc' as 'abc' | 'xbc' | 'xyz'
    if (startsWithGuard(text, 'b', Offset.One)) {
      type test = Expect<Equal<typeof text, 'abc' | 'xbc'>>
      expect(text).toBe('abc')
    } else {
      type test = Expect<Equal<typeof text, 'xyz'>>
    }
  })
})

type Index = number & { __brand: 'Index' }
type Long = 'abcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghij'

namespace BrandedPositionTypeTests {
  type test1 = Expect<Equal<StartsWith<Long, 'a', Index>, boolean>>
  type test2 = Expect<Equal<StartsWith<Long, 'a', Index | 2>, boolean>>
  type test3 = Expect<
    Equal<StartsWith<Long, 'a', 1 & { __brand: 'Index' }>, boolean>
  >
  type test4 = Expect<
    Equal<WhenStartsWith<Long | 'xyz', 'a', Index>, Long | 'xyz'>
  >
  type test5 = Expect<
    Equal<
      WhenStartsWith<string, 'a', Index>,
      WhenStartsWith<string, 'a', number>
    >
  >
  type test6 = Expect<
    Equal<
      WhenStartsWith<Uppercase<string>, 'a', Index | 0>,
      Uppercase<string> & `${string}a${string}`
    >
  >
}

describe('startsWith with a branded number position', () => {
  const long: Long =
    'abcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghij'

  test('should type the result as with a number', () => {
    const result = startsWith(long, 'a', 10 as Index)
    expect(result).toBe(true)
    type test = Expect<Equal<typeof result, boolean>>
  })

  test('should narrow with startsWithGuard as with a number', () => {
    const text = long as Long | 'xyz'
    if (startsWithGuard(text, 'a', 10 as Index)) {
      type test = Expect<Equal<typeof text, Long | 'xyz'>>
      expect(text).toBe(long)
    } else {
      type test = Expect<Equal<typeof text, Long | 'xyz'>>
    }
  })
})
