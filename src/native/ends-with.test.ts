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
  type testUnion8 = Expect<Equal<EndsWith<'abc', 'c' | 'x'>, boolean>>
  type testUnion9 = Expect<Equal<EndsWith<'abc', 'c' | 'bc'>, true>>
}

namespace PositionTypeTests {
  type test1 = Expect<Equal<EndsWith<'abc', 'a', -1000>, false>>
  type test2 = Expect<Equal<EndsWith<'abc', 'c', 100>, true>>
  type test3 = Expect<Equal<EndsWith<'abc', 'a', 0>, false>>
  type test4 = Expect<Equal<EndsWith<'abc', 'b', 2 | 3>, boolean>>
  type test5 = Expect<Equal<EndsWith<'abc', 'b', 2 | undefined>, boolean>>
  type test6 = Expect<Equal<EndsWith<'abc', 'c', 5 | undefined>, true>>
  type test7 = Expect<Equal<EndsWith<'abc', 'c', -1 | 3>, boolean>>
  type test8 = Expect<Equal<EndsWith<'abc', 'c', number>, boolean>>
  type test9 = Expect<Equal<EndsWith<'abc', 'a', 1.5>, boolean>>
  type test10 = Expect<Equal<EndsWith<'abc', 'c', 1e21>, boolean>>
  type test11 = Expect<Equal<EndsWith<'abc', 'c', 1000>, boolean>>
  type test12 = Expect<
    Equal<EndsWith<'abc', 'c', number & { __brand: 'x' }>, boolean>
  >
  type test13 = Expect<Equal<EndsWith<'abc', '', number>, true>>
  type test14 = Expect<Equal<EndsWith<'abc', 'b', 10000>, boolean>>
  type test15 = Expect<Equal<EndsWith<'abc', 'b', 10100>, boolean>>
  type test16 = Expect<Equal<EndsWith<'abc', 'c', -10000>, false>>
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
    test('should return true when the end matches and offset is greater than text length', () => {
      const result = endsWith(text, 'c', 10)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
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

  describe('with a position that is not a whole-number literal', () => {
    test('known limitation: reads a position typed 2 | undefined as 2', () => {
      const position = undefined as 2 | undefined
      const result = endsWith(text, 'b', position)
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, true>>
    })
    test('should return boolean for a position typed number', () => {
      const position: number = 2
      const result = endsWith(text, 'b', position)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, boolean>>
    })
    test('should return boolean for a position typed number | undefined', () => {
      const position = undefined as number | undefined
      const result = endsWith(text, 'b', position)
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, boolean>>
    })
    test('should return boolean for a fractional position', () => {
      const result = endsWith(text, 'b', 2.5)
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, boolean>>
    })
  })

  describe('with explicit type arguments', () => {
    test('should take a position that is not a type argument', () => {
      const result = endsWith<'abc', 'c'>('abc', 'c', 3)
      expect(result).toEqual(true)
      type test1 = Expect<Equal<typeof result, true>>
      const str = 'abc' as string
      const suffix = 'c' as string
      const position: number = 3
      const wide = endsWith<string, string>(str, suffix, position)
      expect(wide).toEqual(true)
      type test2 = Expect<Equal<typeof wide, boolean>>
    })
    test('should check each member against its own end without a position', () => {
      const result = endsWith<'ab' | 'cab', 'b'>('cab', 'b')
      expect(result).toEqual(true)
      type test = Expect<Equal<typeof result, true>>
    })
    test('should check a position against every member', () => {
      const word = 'cab' as 'ab' | 'cab'
      const result = endsWith<'ab' | 'cab', 'b'>(word, 'b', 2)
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, boolean>>
    })
  })

  describe('with an explicit undefined position', () => {
    test('should check against the end of the text', () => {
      const result = endsWith(text, 'b', undefined)
      expect(result).toEqual(false)
      type test = Expect<Equal<typeof result, false>>
    })
  })

  describe('as a value', () => {
    type Check = (text: string, search: string, position?: number) => boolean
    test('is assignable to a function type with an optional position', () => {
      const check: Check = endsWith
      const checks: Record<string, Check> = { endsWith }
      expect(check('abc', 'b', 2)).toBe(true)
      expect(checks.endsWith('abc', 'c', 2)).toBe(false)
    })
    test('can be passed as a callback typed with an optional position', () => {
      const run = (fn: Check) => fn('abc', 'b', 2)
      expect(run(endsWith)).toBe(true)
    })
    test('can be called with its spread Parameters', () => {
      const call = (...args: Parameters<typeof endsWith>) => endsWith(...args)
      expect(call('abc', 'b', 2)).toBe(true)
      expect(call('abc', 'b')).toBe(false)
    })
    test('can be bound', () => {
      const bound = endsWith.bind(null, 'abc')
      expect(bound('b', 2)).toBe(true)
      expect(bound('b')).toBe(false)
    })
    test('can be passed through a generic wrapper', () => {
      function logged<A extends unknown[], R>(fn: (...args: A) => R) {
        return (...args: A) => fn(...args)
      }
      const result = logged(endsWith)('abc', 'b', 2)
      const omitted = logged(endsWith)('abc', 'b')
      expect(result).toBe(true)
      expect(omitted).toBe(false)
      type test1 = Expect<Equal<typeof result, boolean>>
      type test2 = Expect<Equal<typeof omitted, boolean>>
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
  type test4 = Expect<Equal<WhenEndsWith<string, 'c'>, string>>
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
    test('narrows a template text when the result is known', () => {
      const file = 'a.json' as `${string}.json`
      if (endsWithGuard(file, '.json')) {
        type test = Expect<Equal<typeof file, `${string}.json`>>
        expect(file).toBe('a.json')
      } else {
        type test = Expect<Equal<typeof file, never>>
      }
    })
    test('narrows a union of a literal and a template text', () => {
      const file = 'README' as 'README' | `${string}.json`
      if (endsWithGuard(file, '.json')) {
        type test = Expect<Equal<typeof file, `${string}.json`>>
      } else {
        type test = Expect<Equal<typeof file, 'README'>>
        expect(file).toBe('README')
      }
    })
    test('narrows a string text for an empty search', () => {
      const file = 'a.json' as string
      if (endsWithGuard(file, '')) {
        type test = Expect<Equal<typeof file, string>>
        expect(file).toBe('a.json')
      } else {
        type test = Expect<Equal<typeof file, never>>
      }
    })
  })

  describe('with an explicit undefined position', () => {
    test('narrows as if the position were omitted', () => {
      const text = 'abc' as 'abc' | 'xyz'
      if (endsWithGuard(text, 'c', undefined)) {
        type test = Expect<Equal<typeof text, 'abc'>>
        expect(text).toBe('abc')
      } else {
        type test = Expect<Equal<typeof text, 'xyz'>>
      }
    })
  })

  describe('when the result is not known for a member', () => {
    test('does not narrow a string text', () => {
      const file = 'a.json' as string
      if (endsWithGuard(file, '.json')) {
        type test = Expect<Equal<typeof file, string>>
        expect(file).toBe('a.json')
      } else {
        type test = Expect<Equal<typeof file, string>>
      }
    })
    test('does not narrow a template text that may or may not end with the search', () => {
      const path = '/api/a.json' as `/api${string}`
      if (endsWithGuard(path, '.json')) {
        type test = Expect<Equal<typeof path, `/api${string}`>>
        expect(path).toBe('/api/a.json')
      } else {
        type test = Expect<Equal<typeof path, `/api${string}`>>
      }
    })
  })

  describe('when the result is not known for a member of a union', () => {
    const text = 'abc' as 'abc' | 'xyz'
    test('does not narrow for a non-literal search', () => {
      const search = 'c' as string
      if (endsWithGuard(text, search)) {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
      } else {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
      }
    })
    test('does not narrow for a union of searches that splits a member', () => {
      if (endsWithGuard(text, 'c' as 'c' | 'z')) {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
      } else {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
      }
    })
    test('does not narrow for a position typed number', () => {
      const position: number = 3
      if (endsWithGuard(text, 'c', position)) {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
      } else {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
      }
    })
    test('known limitation: narrows a position typed 2 | undefined as 2', () => {
      const position = undefined as 2 | undefined
      if (endsWithGuard(text, 'b', position)) {
        type test = Expect<Equal<typeof text, 'abc'>>
      } else {
        type test = Expect<Equal<typeof text, 'xyz'>>
        expect(text).toBe('abc')
      }
    })
    test('does not narrow for a position typed number | undefined', () => {
      const position = undefined as number | undefined
      if (endsWithGuard(text, 'b', position)) {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
      } else {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
        expect(text).toBe('abc')
      }
    })
    test('does not narrow for a fractional or large position', () => {
      if (endsWithGuard(text, 'b', 2.5)) {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
        expect(text).toBe('abc')
      } else {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
      }
      if (endsWithGuard(text, 'c', 1000)) {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
        expect(text).toBe('abc')
      } else {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
      }
    })
    test('does not narrow for a position typed any', () => {
      const position: any = 2
      const file = 'a.json' as string
      if (endsWithGuard(text, 'b', position)) {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
        expect(text).toBe('abc')
      } else {
        type test = Expect<Equal<typeof text, 'abc' | 'xyz'>>
      }
      if (endsWithGuard(file, '.json', position)) {
        type test = Expect<Equal<typeof file, string>>
      } else {
        type test = Expect<Equal<typeof file, string>>
        expect(file).toBe('a.json')
      }
    })
  })

  describe('with explicit type arguments', () => {
    const text = 'abc' as 'abc' | 'xyz'
    test('narrows when the result is known for every member', () => {
      if (endsWithGuard<'abc' | 'xyz', 'c'>(text, 'c')) {
        type test = Expect<Equal<typeof text, 'abc'>>
        expect(text).toBe('abc')
      } else {
        type test = Expect<Equal<typeof text, 'xyz'>>
      }
    })
    test('returns a plain boolean when the result is not known', () => {
      const position: number = 3
      const result = endsWithGuard<'abc' | 'xyz', 'c', number>(
        text,
        'c',
        position
      )
      type test = Expect<Equal<typeof result, boolean>>
      expect(result).toBe(true)
    })
  })

  describe('in a generic function', () => {
    type Fruit = 'apple' | 'avocado' | 'banana'
    test('narrows a type parameter', () => {
      function pick<F extends Fruit>(fruit: F) {
        if (endsWithGuard(fruit, 'e')) {
          const apple: 'apple' = fruit
          return apple
        }
        return null
      }
      expect(pick('apple')).toBe('apple')
      expect(pick('banana')).toBe(null)
    })
    test('narrows to the members of the type argument', () => {
      function keep<T extends string>(text: T) {
        if (endsWithGuard(text, 'c')) return text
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
        endsWithGuard(fruit, 'o')
      )
      expect(picked).toEqual(['avocado'])
    })
    test('filters a string array and keeps its element type', () => {
      const files: string[] = ['a.json', 'b.ts']
      const picked = files.filter((file) => endsWithGuard(file, '.json'))
      picked.push('c.ts')
      type test = Expect<Equal<typeof picked, string[]>>
      expect(picked).toEqual(['a.json', 'c.ts'])
    })
    test('works with some and find', () => {
      expect(fruits.some((fruit) => endsWithGuard(fruit, 'a'))).toBe(true)
      const found: Fruit | undefined = fruits.find((fruit) =>
        endsWithGuard(fruit, 'a')
      )
      expect(found).toBe('banana')
    })
    test('is assignable to a function type with an optional position', () => {
      type Check = (text: string, search: string, position?: number) => boolean
      const check: Check = endsWithGuard
      const run = (fn: Check) => fn('abc', 'b', 2)
      expect(check('abc', 'c')).toBe(true)
      expect(run(endsWithGuard)).toBe(true)
    })
    test('can be called with its spread Parameters', () => {
      const call = (...args: Parameters<typeof endsWithGuard>) =>
        endsWithGuard(...args)
      expect(call('abc', 'b', 2)).toBe(true)
      expect(call('abc', 'b')).toBe(false)
    })
    test('can be bound', () => {
      const bound = endsWithGuard.bind(null, 'abc')
      expect(bound('b', 2)).toBe(true)
      expect(bound('b')).toBe(false)
    })
    test('can be passed through a generic wrapper', () => {
      function logged<A extends unknown[], R>(fn: (...args: A) => R) {
        return (...args: A) => fn(...args)
      }
      const result = logged(endsWithGuard)('abc', 'b', 2)
      const omitted = logged(endsWithGuard)('abc', 'b')
      expect(result).toBe(true)
      expect(omitted).toBe(false)
      type test1 = Expect<Equal<typeof result, boolean>>
      type test2 = Expect<Equal<typeof omitted, boolean>>
    })
  })

  describe('with a string text', () => {
    test('keeps the text assignable to any string', () => {
      const input = 'a.json' as string
      if (endsWithGuard(input, '.json')) {
        let copy = input
        copy = 'b'
        const list = [input]
        list.push('b')
        const box = { value: input }
        box.value = 'b'
        expect([copy, list, box]).toEqual([
          'b',
          ['a.json', 'b'],
          { value: 'b' },
        ])
      }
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
  })
})
