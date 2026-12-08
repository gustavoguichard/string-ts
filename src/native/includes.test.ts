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

namespace UnionTypeTests {
  type test1 = Expect<Equal<Includes<'ab', 'ab' | 'ba'>, boolean>>
  type test2 = Expect<Equal<Includes<'ab', 'a' | 'b'>, true>>
  type test3 = Expect<Equal<Includes<'ab', 'c' | 'ba'>, false>>
  type test4 = Expect<Equal<Includes<'ab', 'a', -1 | 2>, boolean>>
  type test5 = Expect<Equal<Includes<'ab', 'a', -1 | -5>, true>>
  type test6 = Expect<Equal<Includes<'ab', 'b', 0 | 1.5>, true>>
  type test7 = Expect<Equal<Includes<'ab', 'a', 0.5 | 1>, boolean>>
  type test8 = Expect<
    Equal<Includes<'abc' | 'cab', 'ab' | 'ca', -1 | 1.5>, boolean>
  >
  type test9 = Expect<Equal<Includes<'abc' | 'bac', 'c' | '', -1 | 1>, true>>
}

namespace PositionTypeTests {
  type test1 = Expect<Equal<Includes<'abc', 'b', 1.5>, true>>
  type test2 = Expect<Equal<Includes<'abc', 'a', 1.5>, false>>
  type test3 = Expect<Equal<Includes<'abc', 'a', -0.5>, true>>
  type test4 = Expect<Equal<Includes<'abc', 'c', 2.7>, true>>
  type test5 = Expect<Equal<Includes<'abc', 'a', 0.5>, true>>
  type test6 = Expect<Equal<Includes<'abc', '', 9.5>, true>>
  type test7 = Expect<Equal<Includes<'abc', 'c', 9.5>, false>>
  type test8 = Expect<Equal<Includes<'abc', 'a', 1e-7>, true>>
  type test9 = Expect<Equal<Includes<'abc', 'a', 1e21>, false>>
  type test10 = Expect<Equal<Includes<'abc', '', 1e21>, true>>
  type test11 = Expect<Equal<Includes<'abc', 'a', -1e21>, true>>
  type test12 = Expect<Equal<Includes<'abc', '', 10>, true>>
  type test13 = Expect<Equal<Includes<'', '', -3>, true>>
  type test14 = Expect<Equal<Includes<'abc', 'a', number>, boolean>>
  type test15 = Expect<Equal<Includes<'abc', 'z', number>, false>>
  type test16 = Expect<Equal<Includes<'abc', '', number>, true>>
  type test17 = Expect<Equal<Includes<string, 'a', 0.5>, boolean>>
  type test18 = Expect<Equal<Includes<Uppercase<string>, 'A', 0.5>, boolean>>
}

namespace LargePositionTypeTests {
  type test1 = Expect<Equal<Includes<'abc', 'c', 1000>, false>>
  type test2 = Expect<Equal<Includes<'abc', '', 1000>, true>>
  type test3 = Expect<Equal<Includes<'abc', 'c', 5000>, false>>
  type test4 = Expect<Equal<Includes<'abc', '', 5000>, true>>
  type test5 = Expect<Equal<Includes<'abc', 'a', -1000>, true>>
  type test6 = Expect<Equal<Includes<'abc', 'x', -5000>, false>>
}

namespace NonLiteralTypeTests {
  type test1 = Expect<Equal<Includes<`abc${string}`, 'b'>, true>>
  type test2 = Expect<Equal<Includes<`abc${string}`, 'z'>, boolean>>
  type test3 = Expect<Equal<Includes<`${string}abc`, 'z'>, boolean>>
  type test4 = Expect<Equal<Includes<`abc${string}`, 'c', 1>, true>>
  type test5 = Expect<Equal<Includes<`abc${string}`, 'a', 1>, boolean>>
  type test6 = Expect<Equal<Includes<Uppercase<string>, 'a'>, false>>
  type test7 = Expect<Equal<Includes<Uppercase<string>, 'A'>, boolean>>
  type test8 = Expect<Equal<Includes<Lowercase<string>, 'A'>, false>>
  type test9 = Expect<Equal<Includes<Lowercase<string>, 'a'>, boolean>>
  type test10 = Expect<Equal<Includes<`${number}`, '1'>, boolean>>
  type test11 = Expect<Equal<Includes<'abc', `a${string}`>, boolean>>
  type test12 = Expect<Equal<Includes<'abc', `z${string}`>, false>>
  type test13 = Expect<Equal<Includes<'abc', `a${string}`, 1>, false>>
  type test14 = Expect<Equal<Includes<'ab1', `${number}`>, boolean>>
  type test15 = Expect<Equal<Includes<'ABC', Uppercase<string>>, boolean>>
  type test16 = Expect<Equal<Includes<`abc${string}`, 'x', 3.5>, boolean>>
  type test17 = Expect<Equal<Includes<`abc${string}`, 'a', 3 | 3.5>, boolean>>
}

namespace SegmentTypeTests {
  type test1 = Expect<Equal<Includes<'', `${string}c`>, false>>
  type test2 = Expect<Equal<Includes<'abc', `${string}a`, 1>, false>>
  type test3 = Expect<Equal<Includes<'abc', `${string}c`, 3>, false>>
  type test4 = Expect<Equal<Includes<'abc', `${string}x${string}`>, false>>
  type test5 = Expect<Equal<Includes<Uppercase<string>, `${string}c`>, false>>
  type test6 = Expect<Equal<Includes<'abc', `a${number}c`>, boolean>>
  type test7 = Expect<Equal<Includes<'abc', `a${string}c`>, boolean>>
  type test8 = Expect<Equal<Includes<'abc', `${string}b${string}`>, boolean>>
  type test9 = Expect<Equal<Includes<'a1c', `a${number}c`>, boolean>>
  type test10 = Expect<Equal<Includes<'ab', `${Uppercase<string>}b`>, boolean>>
  type test11 = Expect<Equal<Includes<`x${string}`, `${string}y`>, boolean>>
}

namespace CompatTypeTests {
  type test1 = Expect<
    Equal<['abc', 'b'] extends Parameters<typeof includes> ? true : false, true>
  >
  type test2 = Expect<
    Equal<
      ['abc', 'b'] extends Parameters<typeof includesGuard> ? true : false,
      true
    >
  >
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
    test('should find an empty search when the offset is past the end', () => {
      const result = includes(text, '', 10)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
    })
    test('should handle an offset of any size', () => {
      const result = includes(text, 'e', 1000)
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, false>>
      const empty = includes(text, '', 5000)
      expect(empty).toEqual(true)
      type testEmpty = Expect<Equal<typeof empty, true>>
    })
  })

  describe('with non-integer offset', () => {
    test('should truncate the offset', () => {
      const result = includes(text, 'bcd', 1.5)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
    })
    test('should return false when the truncated offset skips the search', () => {
      const result = includes(text, 'a', 1.5)
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, false>>
    })
    test('should treat a small negative offset as 0', () => {
      const result = includes(text, 'a', -0.5)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
    })
    test('should treat a tiny exponent offset as 0', () => {
      const result = includes(text, 'a', 1e-7)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
    })
    test('should treat a huge exponent offset as past the end', () => {
      const result = includes(text, 'e', 1e21)
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, false>>
    })
  })

  describe('with a position that may be undefined', () => {
    test('should resolve the undefined member as position 0', () => {
      const position = undefined as 1.5 | undefined
      const result = includes('abc', 'a', position)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, boolean>>
    })
    test('should resolve a whole-number position with undefined', () => {
      const position = 2 as 2 | undefined
      const result = includes('abc', 'a', position)
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, boolean>>
    })
    test('should keep a literal when both cases agree', () => {
      const position = undefined as 2 | undefined
      const result = includes('abc', 'c', position)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
    })
    test('should treat an explicit undefined as position 0', () => {
      const result = includes('abc', 'a', undefined)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
    })
    test('should search from 0 without a position', () => {
      const result = includes('abc', 'a')
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
    })
  })

  describe('with indirect calls', () => {
    test('should accept call with two arguments', () => {
      const result = includes.call(undefined, 'abc', 'b')
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, boolean>>
    })
    test('should accept call with a position', () => {
      const result = includes.call(undefined, 'abc', 'b', 2)
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, boolean>>
    })
    test('should accept apply and bind', () => {
      expect(includes.apply(undefined, ['abc', 'b'])).toEqual(true)
      expect(includes.bind(undefined, 'abc')('b')).toEqual(true)
    })
    test('should accept its own parameters as a tuple', () => {
      const args: Parameters<typeof includes> = ['abc', 'b']
      const result = includes(...args)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, boolean>>
    })
    test('should accept a spread position that may be missing', () => {
      const rest = [] as [] | [number]
      const result = includes('abc', 'b', ...rest)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, boolean>>
    })
    test('should be usable by a generic higher-order function', () => {
      const run = <A extends unknown[], R>(fn: (...args: A) => R, ...args: A) =>
        fn(...args)
      const result = run(includes, 'abc', 'b')
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, boolean>>
    })
  })

  describe('with unions', () => {
    test('should resolve each search on its own', () => {
      const search = 'ba' as 'ab' | 'ba'
      const result = includes('ab', search)
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, boolean>>
    })
    test('should resolve each position on its own', () => {
      const position = 2 as -1 | 2
      const result = includes('ab', 'a', position)
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, boolean>>
    })
    test('should keep a literal when every member agrees', () => {
      const search = 'b' as 'a' | 'b'
      const position = -1 as -1 | 0.5
      const result = includes('ab', search, position)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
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
  type test8 = Expect<Equal<WhenIncludes<'ab' | 'xy', 'ba' | 'ab'>, 'ab'>>
  type test9 = Expect<
    Equal<WhenIncludes<'ab' | 'ba', 'a', -1 | 1>, 'ab' | 'ba'>
  >
  type test10 = Expect<Equal<WhenIncludes<'ab' | 'ba', 'a', 1.5>, 'ba'>>
  type test11 = Expect<
    Equal<
      WhenIncludes<`ab${string}` | 'xy', 'z'>,
      `ab${string}` & `${string}z${string}`
    >
  >
}

namespace NonLiteralGuardTypeTests {
  type test1 = Expect<
    Equal<WhenIncludes<string, 'a', number>, `${string}a${string}`>
  >
  type test2 = Expect<
    Equal<WhenIncludes<`${string}a`, 'b'>, `${string}a` & `${string}b${string}`>
  >
  type test3 = Expect<
    Equal<
      WhenIncludes<string, 'a' | 'b'>,
      `${string}a${string}` | `${string}b${string}`
    >
  >
  type test4 = Expect<
    Equal<WhenIncludes<string, `ab${string}`>, `${string}ab${string}`>
  >
  type test5 = Expect<Equal<WhenIncludes<string, '', number>, string>>
  type test6 = Expect<Equal<WhenIncludes<string, string>, string>>
  type test7 = Expect<
    Equal<WhenIncludes<`${string}a${string}`, 'a', 1>, `${string}a${string}`>
  >
  type test8 = Expect<Equal<WhenIncludes<Uppercase<string>, 'a'>, never>>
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
  })

  describe('with a position that may be undefined', () => {
    test('does not narrow a member that only one case includes', () => {
      const text = 'abc' as 'abc' | 'bca' | 'xyz'
      const position = undefined as 1.5 | undefined

      if (includesGuard(text, 'a', position)) {
        type test = Expect<Equal<typeof text, 'abc' | 'bca' | 'xyz'>>
        expect(text).toBe('abc')
      } else {
        type test = Expect<Equal<typeof text, 'abc' | 'bca' | 'xyz'>>
        throw new Error('unreachable')
      }
    })
    test('narrows when every member gives the same result in both cases', () => {
      const text = 'xyz' as 'bca' | 'xyz'
      const position = 2 as 2 | undefined

      if (includesGuard(text, 'a', position)) {
        type test = Expect<Equal<typeof text, 'bca'>>
        throw new Error('unreachable')
      } else {
        type test = Expect<Equal<typeof text, 'xyz'>>
        expect(text).toBe('xyz')
      }
    })
    test('treats an explicit undefined as position 0', () => {
      const text = 'abc' as 'abc' | 'xyz'

      if (includesGuard(text, 'a', undefined)) {
        type test = Expect<Equal<typeof text, 'abc'>>
        expect(text).toBe('abc')
      } else {
        type test = Expect<Equal<typeof text, 'xyz'>>
        throw new Error('unreachable')
      }
    })
  })

  describe('with a non-literal text', () => {
    test('narrows a string to the strings that contain the search', () => {
      const text = 'xay' as string
      if (includesGuard(text, 'a')) {
        type test = Expect<Equal<typeof text, `${string}a${string}`>>
        expect(text).toBe('xay')
      } else {
        type test = Expect<Equal<typeof text, string>>
        throw new Error('expected xay to include a')
      }
    })
    test('keeps a string whole in the else branch', () => {
      const text = 'xay' as string
      if (includesGuard(text, 'a', 2)) {
        type test = Expect<Equal<typeof text, `${string}a${string}`>>
        throw new Error('expected xay not to include a from 2')
      } else {
        type test = Expect<Equal<typeof text, string>>
        expect(text).toBe('xay')
      }
    })
    test('narrows a template member and keeps it in the else branch', () => {
      const text = 'id-1' as 'none' | `id-${string}`
      if (includesGuard(text, 'x')) {
        type test = Expect<
          Equal<typeof text, `id-${string}` & `${string}x${string}`>
        >
        throw new Error('expected id-1 not to include x')
      } else {
        type test = Expect<Equal<typeof text, 'none' | `id-${string}`>>
        expect(text).toBe('id-1')
      }
    })
  })

  describe('when narrowing would be wrong in a branch', () => {
    test('does not narrow with a non-literal search', () => {
      const text = 'abc' as string
      const search = 'x' as string
      const result = includesGuard(text, search)
      type test = Expect<Equal<typeof result, boolean>>
      expect(result).toBe(false)
      if (includesGuard(text, search)) {
        type test = Expect<Equal<typeof text, string>>
        throw new Error('expected abc not to include x')
      } else {
        type test = Expect<Equal<typeof text, string>>
        expect(text).toBe('abc')
      }
    })
    test('does not narrow a literal with a non-literal position', () => {
      const text = 'abc' as 'abc' | 'xyz'
      const position = 1 as number
      if (includesGuard(text, 'a', position)) {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
        throw new Error('expected abc not to include a from 1')
      } else {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
        expect(text).toBe('abc')
      }
    })
    test('does not narrow a member that only some of the searches match', () => {
      const text = 'abc' as 'abc' | 'xyz'
      const search = 'b' as 'b' | 'y'
      if (includesGuard(text, search)) {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
        expect(text).toBe('abc')
      } else {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
        throw new Error('expected abc to include b')
      }
    })
    test('does not narrow a member that has no narrower type', () => {
      const text = 'ab' as `${string}a${string}`
      if (includesGuard(text, 'a', 1)) {
        type test = Expect<Equal<typeof text, `${string}a${string}`>>
        throw new Error('expected ab not to include a from 1')
      } else {
        type test = Expect<Equal<typeof text, `${string}a${string}`>>
        expect(text).toBe('ab')
      }
    })
  })

  describe('in a generic function', () => {
    test('narrows to the deferred filter', () => {
      const check = <X extends string>(text: X) => {
        if (includesGuard(text, 'a')) {
          type test = Expect<Equal<typeof text, WhenIncludes<X, 'a'>>>
          return true
        }
        type test = Expect<Equal<typeof text, X>>
        return false
      }
      expect(check('xay')).toBe(true)
      expect(check('xyz')).toBe(false)
    })
  })

  describe('with indirect calls', () => {
    test('accepts call with two arguments', () => {
      const result = includesGuard.call(undefined, 'abc', 'b')
      expect(result).toBe(true)
      type test = Expect<Equal<typeof result, boolean>>
    })
    test('accepts its own parameters as a tuple', () => {
      const args: Parameters<typeof includesGuard> = ['abc', 'b']
      expect(includesGuard(...args)).toBe(true)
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
    test('narrows with a position of any size', () => {
      const value = 'abcde' as 'abcde' | 'xyz'
      if (includesGuard(value, 'e', 1000)) {
        type test = Expect<Equal<typeof value, never>>
        throw new Error('expected no match past the end')
      } else {
        type test = Expect<Equal<typeof value, 'abcde' | 'xyz'>>
        expect(value).toBe('abcde')
      }
      if (!includesGuard(value, '', 5000)) {
        throw new Error('expected an empty search to match past the end')
      }
      type test = Expect<Equal<typeof value, 'abcde' | 'xyz'>>
      expect(value).toBe('abcde')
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
  type test1 = Expect<Equal<Includes<'abc', 'a', Offset.One>, false>>
  type test2 = Expect<Equal<Includes<'abc', 'b', Offset.One>, true>>
  type test3 = Expect<
    Equal<Includes<'abc', 'a', NegativeOffset.MinusOne>, true>
  >
  type test4 = Expect<
    Equal<Includes<'abc', 'a', FractionalOffset.OneAndHalf>, false>
  >
  type test6 = Expect<Equal<Includes<'abc', 'a', Offset>, boolean>>
  type test7 = Expect<Equal<Includes<'abc', 'c', Offset>, true>>
  type test8 = Expect<Equal<Includes<'abc', 'a', Offset.One | 5>, false>>
  type test9 = Expect<
    Equal<Includes<'abc', 'a', ComputedOffset.Length>, boolean>
  >
  type test10 = Expect<
    Equal<WhenIncludes<'abc' | 'bca' | 'xyz', 'a', Offset.Two>, 'bca'>
  >
}

describe('includes with a numeric enum position', () => {
  test('should resolve the member as its value', () => {
    const result = includes('abc', 'a', Offset.One)
    expect(result).toBe(false)
    type test = Expect<Equal<typeof result, false>>
  })

  test('should narrow with includesGuard', () => {
    const text = 'bca' as 'abc' | 'bca' | 'xyz'
    if (includesGuard(text, 'a', Offset.Two)) {
      type test = Expect<Equal<typeof text, 'bca'>>
      expect(text).toBe('bca')
    } else {
      type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
    }
  })
})

type Index = number & { __brand: 'Index' }
type Long = 'abcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghij'

namespace BrandedPositionTypeTests {
  type test1 = Expect<Equal<Includes<Long, 'b', Index>, boolean>>
  type test2 = Expect<Equal<Includes<Long, 'x', Index>, false>>
  type test3 = Expect<Equal<Includes<Long, 'b', Index | 2>, boolean>>
  type test4 = Expect<Equal<Includes<'aab', 'b', Index>, boolean>>
  type test5 = Expect<Equal<WhenIncludes<'aab' | 'zz', 'b', Index>, 'aab'>>
  type test6 = Expect<Equal<WhenIncludes<Long | 'xyz', 'b', Index>, Long>>
  type test7 = Expect<
    Equal<Includes<Long, 'b', 1 & { __brand: 'Index' }>, boolean>
  >
  type test8 = Expect<Equal<Includes<Uppercase<string>, 'a', Index | 2>, false>>
  type test9 = Expect<
    Equal<WhenIncludes<Uppercase<string>, 'a', Index | 2>, never>
  >
}

describe('includes with a branded number position', () => {
  const long: Long =
    'abcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghij'

  test('should type the result as with a number', () => {
    const result = includes(long, 'b', 10 as Index)
    expect(result).toBe(true)
    type test = Expect<Equal<typeof result, boolean>>

    const missing = includes(long, 'x', 10 as Index)
    expect(missing).toBe(false)
    type test2 = Expect<Equal<typeof missing, false>>
  })

  test('should narrow with includesGuard as with a number', () => {
    const text = long as Long | 'xyz'
    if (includesGuard(text, 'b', 10 as Index)) {
      type test = Expect<Equal<typeof text, Long | 'xyz'>>
      expect(text).toBe(long)
    } else {
      type test = Expect<Equal<typeof text, Long | 'xyz'>>
    }
  })
})
