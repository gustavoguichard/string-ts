import { type PadEnd, padEnd } from './pad-end.js'

namespace TypeTests {
  type test1 = Expect<Equal<PadEnd<'hello', 10, ' '>, 'hello     '>>
  type test2 = Expect<Equal<PadEnd<string, 10, ' '>, string>>
  type test3 = Expect<Equal<PadEnd<Uppercase<string>, 10, ' '>, string>>
  type test4 = Expect<Equal<PadEnd<'hello', number, ' '>, string>>
  type test5 = Expect<Equal<PadEnd<'hello', 10, string>, string>>
  type test6 = Expect<Equal<PadEnd<'a' | 'b', 3, 'x'>, 'axx' | 'bxx'>>
  type test7 = Expect<Equal<PadEnd<'a', 3, 'x' | 'y'>, 'axx' | 'ayy'>>
}

namespace BrandedLengthTests {
  type Length = number & { __brand: 'Length' }
  type test1 = Expect<Equal<PadEnd<'ab', Length>, string>>
  type test2 = Expect<Equal<PadEnd<'ab', Length | 2>, string>>
  type test3 = Expect<Equal<PadEnd<'ab', 4 & { __brand: 'Length' }>, string>>
}

describe('padEnd', () => {
  test('should pad a string at the end', () => {
    const data = 'hello'
    const result = padEnd(data, 10)
    expect(result).toEqual('hello     ')
    type test = Expect<Equal<typeof result, 'hello     '>>
  })

  test('should pad with a given string', () => {
    const data = 'hello'
    const result = padEnd(data, 10, '=>')
    expect(result).toEqual('hello=>=>=')
    type test = Expect<Equal<typeof result, 'hello=>=>='>>
  })

  test('should not pad if no arguments are given', () => {
    const data = 'hello'
    const result = padEnd(data)
    expect(result).toEqual('hello')
    type test = Expect<Equal<typeof result, 'hello'>>
  })

  test('should not pad or truncate if length is shorter than string', () => {
    const data = 'hello'
    const result = padEnd(data, 3, '=')
    expect(result).toEqual('hello')
    type test = Expect<Equal<typeof result, 'hello'>>
  })

  test('should not pad for negative numbers', () => {
    const data = 'hello'
    const result = padEnd(data, -1, '=')
    expect(result).toEqual('hello')
    type test = Expect<Equal<typeof result, 'hello'>>
  })

  test('should type a branded number length as a number', () => {
    const result = padEnd('ab', 4 as number & { __brand: 'Length' })
    expect(result).toEqual('ab  ')
    type test = Expect<Equal<typeof result, string>>
  })
})
