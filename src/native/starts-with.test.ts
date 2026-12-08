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
    test('known limitation: reads a position typed 1 | undefined as 1', () => {
      const position = undefined as 1 | undefined
      const result = startsWith(text, 'b', position)
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, true>>
    })
    test('should return boolean for a position typed number', () => {
      const position: number = 1
      const result = startsWith(text, 'b', position)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, boolean>>
    })
    test('should return boolean for a position typed number | undefined', () => {
      const position = undefined as number | undefined
      const result = startsWith(text, 'b', position)
      expect(result).toEqual(false)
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
    test('can be called with its spread Parameters', () => {
      const call = (...args: Parameters<typeof startsWith>) =>
        startsWith(...args)
      expect(call('abc', 'b', 1)).toBe(true)
      expect(call('abc', 'b')).toBe(false)
    })
    test('can be bound', () => {
      const bound = startsWith.bind(null, 'abc')
      expect(bound('b', 1)).toBe(true)
      expect(bound('b')).toBe(false)
    })
    test('keeps its literal result through a generic wrapper', () => {
      function logged<A extends unknown[], R>(fn: (...args: A) => R) {
        return (...args: A) => fn(...args)
      }
      const result = logged(startsWith)('abc', 'b', 1)
      const omitted = logged(startsWith)('abc', 'b')
      expect(result).toBe(true)
      expect(omitted).toBe(false)
      type test1 = Expect<Equal<typeof result, true>>
      type test2 = Expect<Equal<typeof omitted, false>>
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
  type test4 = Expect<Equal<WhenStartsWith<string, 'a'>, string>>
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
    test('narrows a template text when the result is known', () => {
      const path = '/users/1' as `/users/${string}`
      if (startsWithGuard(path, '/users')) {
        type test = Expect<Equal<typeof path, `/users/${string}`>>
        expect(path).toBe('/users/1')
      } else {
        type test = Expect<Equal<typeof path, never>>
      }
    })
    test('narrows a union of a literal and a template text', () => {
      const path = 'about' as 'about' | `/users/${string}`
      if (startsWithGuard(path, '/users')) {
        type test = Expect<Equal<typeof path, `/users/${string}`>>
      } else {
        type test = Expect<Equal<typeof path, 'about'>>
        expect(path).toBe('about')
      }
    })
    test('narrows a string text for an empty search', () => {
      const path = '/api/users' as string
      if (startsWithGuard(path, '')) {
        type test = Expect<Equal<typeof path, string>>
        expect(path).toBe('/api/users')
      } else {
        type test = Expect<Equal<typeof path, never>>
      }
    })
  })

  describe('with an explicit undefined position', () => {
    test('narrows as if the position were omitted', () => {
      const text = 'abc' as 'abc' | 'xyz'
      if (startsWithGuard(text, 'a', undefined)) {
        type test = Expect<Equal<typeof text, 'abc'>>
        expect(text).toBe('abc')
      } else {
        type test = Expect<Equal<typeof text, 'xyz'>>
      }
    })
  })

  describe('when the result is not known for a member', () => {
    test('does not narrow a string text', () => {
      const path = '/api/users' as string
      if (startsWithGuard(path, '/api')) {
        type test = Expect<Equal<typeof path, string>>
        expect(path).toBe('/api/users')
      } else {
        type test = Expect<Equal<typeof path, string>>
      }
      if (startsWithGuard(path, 'api', 1)) {
        type test = Expect<Equal<typeof path, string>>
        expect(path).toBe('/api/users')
      } else {
        type test = Expect<Equal<typeof path, string>>
      }
    })
    test('does not narrow a template text that may or may not start with the search', () => {
      const file = 'a.json' as `${string}.json`
      if (startsWithGuard(file, '/api')) {
        type test = Expect<Equal<typeof file, `${string}.json`>>
      } else {
        type test = Expect<Equal<typeof file, `${string}.json`>>
        expect(file).toBe('a.json')
      }
    })
  })

  describe('when the result is not known for a member of a union', () => {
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
    test('known limitation: narrows a position typed 1 | undefined as 1', () => {
      const position = undefined as 1 | undefined
      if (startsWithGuard(text, 'b', position)) {
        type test = Expect<Equal<typeof text, 'abc'>>
      } else {
        type test = Expect<Equal<typeof text, 'bc'>>
        expect(text).toBe('abc')
      }
    })
    test('does not narrow for a position typed number | undefined', () => {
      const position = undefined as number | undefined
      if (startsWithGuard(text, 'b', position)) {
        type test = Expect<Equal<typeof text, 'abc' | 'bc'>>
      } else {
        type test = Expect<Equal<typeof text, 'abc' | 'bc'>>
        expect(text).toBe('abc')
      }
    })
    test('does not narrow for a position typed number or a large position', () => {
      const position: number = 1
      if (startsWithGuard(text, 'b', position)) {
        type test = Expect<Equal<typeof text, 'abc' | 'bc'>>
        expect(text).toBe('abc')
      } else {
        type test = Expect<Equal<typeof text, 'abc' | 'bc'>>
      }
      if (startsWithGuard(text, 'b', 1000)) {
        type test = Expect<Equal<typeof text, 'abc' | 'bc'>>
      } else {
        type test = Expect<Equal<typeof text, 'abc' | 'bc'>>
        expect(text).toBe('abc')
      }
    })
    test('does not narrow for a position typed any', () => {
      const position: any = 1
      const str = 'abc' as string
      if (startsWithGuard(text, 'b', position)) {
        type test = Expect<Equal<typeof text, 'abc' | 'bc'>>
        expect(text).toBe('abc')
      } else {
        type test = Expect<Equal<typeof text, 'abc' | 'bc'>>
      }
      if (startsWithGuard(str, 'b', position)) {
        type test = Expect<Equal<typeof str, string>>
        expect(str).toBe('abc')
      } else {
        type test = Expect<Equal<typeof str, string>>
      }
    })
  })

  describe('with explicit type arguments', () => {
    const text = 'abc' as 'abc' | 'xyz'
    test('narrows when the result is known for every member', () => {
      if (startsWithGuard<'abc' | 'xyz', 'a'>(text, 'a')) {
        type test = Expect<Equal<typeof text, 'abc'>>
        expect(text).toBe('abc')
      } else {
        type test = Expect<Equal<typeof text, 'xyz'>>
      }
    })
    test('returns a plain boolean when the result is not known', () => {
      const search = 'a' as string
      const result = startsWithGuard<'abc' | 'xyz', string>(text, search)
      type test = Expect<Equal<typeof result, boolean>>
      expect(result).toBe(true)
    })
  })

  describe('in a generic function', () => {
    type Fruit = 'apple' | 'avocado' | 'banana'
    test('narrows a type parameter', () => {
      function pick<F extends Fruit>(fruit: F) {
        if (startsWithGuard(fruit, 'a')) {
          const picked: 'apple' | 'avocado' = fruit
          return picked
        }
        return null
      }
      expect(pick('apple')).toBe('apple')
      expect(pick('banana')).toBe(null)
    })
    test('narrows to the members of the type argument', () => {
      function keep<T extends string>(text: T) {
        if (startsWithGuard(text, 'a')) return text
        return null
      }
      const result = keep('abc' as 'abc' | 'xbc')
      type test = Expect<Equal<typeof result, 'abc' | null>>
      expect(result).toBe('abc')
    })
  })

  describe('as a callback', () => {
    type Fruit = 'apple' | 'avocado' | 'banana'
    const fruits: Fruit[] = ['apple', 'avocado', 'banana']
    test('filters a union of literals', () => {
      const picked: Fruit[] = fruits.filter((fruit) =>
        startsWithGuard(fruit, 'a')
      )
      expect(picked).toEqual(['apple', 'avocado'])
    })
    test('filters a string array and keeps its element type', () => {
      const names: string[] = ['ann', 'bob']
      const picked = names.filter((name) => startsWithGuard(name, 'a'))
      picked.push('bob')
      type test = Expect<Equal<typeof picked, string[]>>
      expect(picked).toEqual(['ann', 'bob'])
    })
    test('does not turn a combined check on a string into a type guard', () => {
      const paths: (string | null)[] = ['/api/users', null, '/home']
      const combined = paths.filter(
        (path) => path !== null && startsWithGuard(path, '/api')
      )
      const stepped = paths
        .filter((path): path is string => path !== null)
        .filter((path) => startsWithGuard(path, '/api'))
      type test1 = Expect<Equal<typeof combined, (string | null)[]>>
      type test2 = Expect<Equal<typeof stepped, string[]>>
      expect(combined).toEqual(['/api/users'])
      expect(stepped).toEqual(['/api/users'])
    })
    test('works with some and find', () => {
      expect(fruits.some((fruit) => startsWithGuard(fruit, 'b'))).toBe(true)
      const found: Fruit | undefined = fruits.find((fruit) =>
        startsWithGuard(fruit, 'b')
      )
      expect(found).toBe('banana')
    })
    test('is assignable to a function type with an optional position', () => {
      type Check = (text: string, search: string, position?: number) => boolean
      const check: Check = startsWithGuard
      const run = (fn: Check) => fn('abc', 'b', 1)
      expect(check('abc', 'a')).toBe(true)
      expect(run(startsWithGuard)).toBe(true)
    })
    test('can be called with its spread Parameters', () => {
      const call = (...args: Parameters<typeof startsWithGuard>) =>
        startsWithGuard(...args)
      expect(call('abc', 'b', 1)).toBe(true)
      expect(call('abc', 'b')).toBe(false)
    })
    test('can be bound', () => {
      const bound = startsWithGuard.bind(null, 'abc')
      expect(bound('b', 1)).toBe(true)
      expect(bound('b')).toBe(false)
    })
    test('can be passed through a generic wrapper', () => {
      function logged<A extends unknown[], R>(fn: (...args: A) => R) {
        return (...args: A) => fn(...args)
      }
      const result = logged(startsWithGuard)('abc', 'b', 1)
      const omitted = logged(startsWithGuard)('abc', 'b')
      expect(result).toBe(true)
      expect(omitted).toBe(false)
      type test1 = Expect<Equal<typeof result, boolean>>
      type test2 = Expect<Equal<typeof omitted, boolean>>
    })
  })

  describe('with a string text', () => {
    test('keeps the text assignable to any string', () => {
      const input = 'abc' as string
      if (startsWithGuard(input, 'a')) {
        let copy = input
        copy = 'b'
        const list = [input]
        list.push('b')
        const box = { value: input }
        box.value = 'b'
        expect([copy, list, box]).toEqual(['b', ['abc', 'b'], { value: 'b' }])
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
