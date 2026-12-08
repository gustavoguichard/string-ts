import { type Length, length } from './length.js'

namespace TypeTests {
  type test1 = Expect<Equal<Length<'some nice string'>, 16>>
  type test2 = Expect<Equal<Length<Uppercase<string>>, number>>
  type test3 = Expect<Equal<Length<string>, number>>
  type test4 = Expect<Equal<Length<`id-${any}`>, number>>
  type test5 = Expect<Equal<Length<'abc' | `id-${any}`>, number>>
  type test6 = Expect<Equal<Length<string & { __brand: 'UserId' }>, number>>
}

describe('length', () => {
  test('should widen to number for a branded string', () => {
    const id = 'abc' as string & { __brand: 'UserId' }
    const result = length(id)
    expect(result).toEqual(3)
    type test = Expect<Equal<typeof result, number>>
  })

  test('should return the lenght of a string at both type level and runtime level', () => {
    const data = 'some nice string'
    const result = length(data)
    expect(result).toEqual(16)
    type test = Expect<Equal<typeof result, 16>>
  })
})
