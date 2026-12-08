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
    test('known limitation: reads a position typed 1 | undefined as 1', () => {
      const position = undefined as 1 | undefined
      const result = includes(text, 'a', position)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, false>>
    })
    test('should return boolean for a position typed number', () => {
      const position: number = 1
      const result = includes(text, 'b', position)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, boolean>>
    })
    test('should return boolean for a position typed number | undefined', () => {
      const position = undefined as number | undefined
      const result = includes(text, 'a', position)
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
    test('can be called with its spread Parameters', () => {
      const call = (...args: Parameters<typeof includes>) => includes(...args)
      expect(call('abc', 'a', 1)).toBe(false)
      expect(call('abc', 'a')).toBe(true)
    })
    test('can be bound', () => {
      const bound = includes.bind(null, 'abc')
      expect(bound('a', 1)).toBe(false)
      expect(bound('a')).toBe(true)
    })
    test('keeps its literal result through a generic wrapper', () => {
      function logged<A extends unknown[], R>(fn: (...args: A) => R) {
        return (...args: A) => fn(...args)
      }
      const result = logged(includes)('abc', 'a', 1)
      const omitted = logged(includes)('abc', 'a')
      expect(result).toBe(false)
      expect(omitted).toBe(true)
      type test1 = Expect<Equal<typeof result, false>>
      type test2 = Expect<Equal<typeof omitted, true>>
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
  type test4 = Expect<Equal<WhenIncludes<string, 'bcd'>, string>>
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
    test('narrows a template text when the result is known', () => {
      const text = 'id-1' as `id-${string}`
      if (includesGuard(text, 'id-')) {
        type test = Expect<Equal<typeof text, `id-${string}`>>
        expect(text).toBe('id-1')
      } else {
        type test = Expect<Equal<typeof text, never>>
      }
    })
    test('narrows a union of a literal and a template text', () => {
      const path = 'about' as 'about' | `/users/${string}`
      if (includesGuard(path, '/users')) {
        type test = Expect<Equal<typeof path, `/users/${string}`>>
      } else {
        type test = Expect<Equal<typeof path, 'about'>>
        expect(path).toBe('about')
      }
    })
    test('narrows a string text for an empty search', () => {
      const text = 'abc' as string
      if (includesGuard(text, '')) {
        type test = Expect<Equal<typeof text, string>>
        expect(text).toBe('abc')
      } else {
        type test = Expect<Equal<typeof text, never>>
      }
    })
  })

  describe('with an explicit undefined position', () => {
    test('narrows as if the position were omitted', () => {
      const text = 'abc' as 'abc' | 'xyz'
      if (includesGuard(text, 'a', undefined)) {
        type test = Expect<Equal<typeof text, 'abc'>>
        expect(text).toBe('abc')
      } else {
        type test = Expect<Equal<typeof text, 'xyz'>>
      }
    })
  })

  describe('when the result is not known for a member', () => {
    test('does not narrow a string text', () => {
      const text = 'a/b' as string
      if (includesGuard(text, '/')) {
        type test = Expect<Equal<typeof text, string>>
        expect(text).toBe('a/b')
      } else {
        type test = Expect<Equal<typeof text, string>>
      }
    })
    test('does not narrow a template text that may or may not include the search', () => {
      const text = 'id-1' as `id-${string}`
      if (includesGuard(text, '1')) {
        type test = Expect<Equal<typeof text, `id-${string}`>>
        expect(text).toBe('id-1')
      } else {
        type test = Expect<Equal<typeof text, `id-${string}`>>
      }
    })
  })

  describe('when the result is not known for a member of a union', () => {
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
    test('known limitation: narrows a position typed 1 | undefined as 1', () => {
      const position = undefined as 1 | undefined
      if (includesGuard(text, 'a', position)) {
        type test = Expect<Equal<typeof text, never>>
        expect(text).toBe('abc')
      } else {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
      }
    })
    test('does not narrow for a position typed number | undefined', () => {
      const position = undefined as number | undefined
      if (includesGuard(text, 'a', position)) {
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
    test('does not narrow for a fractional or large position', () => {
      if (includesGuard(text, 'b', 1.5)) {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
        expect(text).toBe('abc')
      } else {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
      }
      if (includesGuard(text, 'b', 1000)) {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
      } else {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
        expect(text).toBe('abc')
      }
    })
    test('does not narrow for a position typed any', () => {
      const position: any = 1
      const str = 'abc' as string
      if (includesGuard(text, 'a', position)) {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
      } else {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
        expect(text).toBe('abc')
      }
      if (includesGuard(str, 'a', position)) {
        type test = Expect<Equal<typeof str, string>>
      } else {
        type test = Expect<Equal<typeof str, string>>
        expect(str).toBe('abc')
      }
    })
  })

  describe('with explicit type arguments', () => {
    const text = 'abc' as 'abc' | 'xyz'
    test('narrows when the result is known for every member', () => {
      if (includesGuard<'abc' | 'xyz', 'a'>(text, 'a')) {
        type test = Expect<Equal<typeof text, 'abc'>>
        expect(text).toBe('abc')
      } else {
        type test = Expect<Equal<typeof text, 'xyz'>>
      }
    })
    test('returns a plain boolean when the result is not known', () => {
      const str = 'abc' as string
      const search = 'b' as string
      const result1 = includesGuard<string, string>(str, search)
      const result2 = includesGuard<'abc' | 'xyz', 'a' | 'x'>(text, 'a')
      type test1 = Expect<Equal<typeof result1, boolean>>
      type test2 = Expect<Equal<typeof result2, boolean>>
      expect(result1).toBe(true)
      expect(result2).toBe(true)
    })
  })

  describe('in a generic function', () => {
    type Fruit = 'apple' | 'avocado' | 'banana'
    test('narrows a type parameter', () => {
      function pick<F extends Fruit>(fruit: F) {
        if (includesGuard(fruit, 'v')) {
          const avocado: 'avocado' = fruit
          return avocado
        }
        return null
      }
      expect(pick('avocado')).toBe('avocado')
      expect(pick('apple')).toBe(null)
    })
    test('narrows to the members of the type argument', () => {
      function keep<T extends string>(text: T) {
        if (includesGuard(text, 'b')) return text
        return null
      }
      const result = keep('abc' as 'abc' | 'xyz')
      type test = Expect<Equal<typeof result, 'abc' | null>>
      expect(result).toBe('abc')
    })
  })

  describe('as a callback', () => {
    type Fruit = 'apple' | 'avocado' | 'banana'
    const fruits: Fruit[] = ['apple', 'avocado', 'banana']
    test('filters a union of literals', () => {
      const picked: Fruit[] = fruits.filter((fruit) =>
        includesGuard(fruit, 'p')
      )
      expect(picked).toEqual(['apple'])
    })
    test('filters a string array and keeps its element type', () => {
      const names: string[] = ['ann@x', 'bob']
      const picked = names.filter((name) => includesGuard(name, '@'))
      picked.push('bob')
      type test = Expect<Equal<typeof picked, string[]>>
      expect(picked).toEqual(['ann@x', 'bob'])
    })
    test('works with some and find', () => {
      expect(fruits.some((fruit) => includesGuard(fruit, 'v'))).toBe(true)
      const found: Fruit | undefined = fruits.find((fruit) =>
        includesGuard(fruit, 'v')
      )
      expect(found).toBe('avocado')
    })
    test('is assignable to a function type with an optional position', () => {
      type Check = (text: string, search: string, position?: number) => boolean
      const check: Check = includesGuard
      const run = (fn: Check) => fn('abc', 'a', 1)
      expect(check('abc', 'b', 1)).toBe(true)
      expect(run(includesGuard)).toBe(false)
    })
    test('can be called with its spread Parameters', () => {
      const call = (...args: Parameters<typeof includesGuard>) =>
        includesGuard(...args)
      expect(call('abc', 'a', 1)).toBe(false)
      expect(call('abc', 'a')).toBe(true)
    })
    test('can be bound', () => {
      const bound = includesGuard.bind(null, 'abc')
      expect(bound('a', 1)).toBe(false)
      expect(bound('a')).toBe(true)
    })
    test('can be passed through a generic wrapper', () => {
      function logged<A extends unknown[], R>(fn: (...args: A) => R) {
        return (...args: A) => fn(...args)
      }
      const result = logged(includesGuard)('abc', 'a', 1)
      const omitted = logged(includesGuard)('abc', 'a')
      expect(result).toBe(false)
      expect(omitted).toBe(true)
      type test1 = Expect<Equal<typeof result, boolean>>
      type test2 = Expect<Equal<typeof omitted, boolean>>
    })
  })

  describe('with a string text', () => {
    test('keeps the text assignable to any string', () => {
      const input = 'a@b' as string
      if (includesGuard(input, '@')) {
        let copy = input
        copy = 'b'
        const list = [input]
        list.push('b')
        const box = { value: input }
        box.value = 'b'
        expect([copy, list, box]).toEqual(['b', ['a@b', 'b'], { value: 'b' }])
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
