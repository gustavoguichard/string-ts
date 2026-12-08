import type { Math } from '../internal/math.js'

namespace MathTest {
  // NOTE: `Subtract` only supports non-negative integers
  type testSubtract1 = Expect<Equal<Math.Subtract<2, 1>, 1>>
  type testSubtract2 = Expect<Equal<Math.Subtract<2, 2>, 0>>
  type testSubtract3 = Expect<Equal<Math.Subtract<number, 2>, number>>
  type testSubtract4 = Expect<Equal<Math.Subtract<2, number>, number>>

  type testIsNegative1 = Expect<Equal<Math.IsNegative<2>, false>>
  type testIsNegative2 = Expect<Equal<Math.IsNegative<0>, false>>
  type testIsNegative3 = Expect<Equal<Math.IsNegative<-1>, true>>

  type testAbs1 = Expect<Equal<Math.Abs<-1>, 1>>
  type testAbs2 = Expect<Equal<Math.Abs<1>, 1>>
  type testAbs3 = Expect<Equal<Math.Abs<0>, 0>>
  type testAbs4 = Expect<Equal<Math.Abs<-0>, 0>>
  type testAbs5 = Expect<Equal<Math.Abs<number>, number>>

  type testGetPositiveIndex1 = Expect<
    Equal<Math.GetPositiveIndex<'abc', -1>, 2>
  >
  type testGetPositiveIndex2 = Expect<
    Equal<Math.GetPositiveIndex<string, -1>, number>
  >

  type testIndex1 = Expect<Equal<Math.Index<-999 | 0 | 999>, -999 | 0 | 999>>
  type testIndex2 = Expect<Equal<Math.Index<1000>, number>>
  type testIndex3 = Expect<Equal<Math.Index<-1000>, number>>
  type testIndex4 = Expect<Equal<Math.Index<1.5>, number>>
  type testIndex5 = Expect<Equal<Math.Index<1e21>, number>>
  type testIndex6 = Expect<Equal<Math.Index<number & { __brand: 'x' }>, number>>
  type testIndex7 = Expect<Equal<Math.Index<10000>, number>>
  type testIndex8 = Expect<Equal<Math.Index<100000>, number>>
  type testIndex9 = Expect<Equal<Math.Index<20000>, number>>
  type testIndex10 = Expect<Equal<Math.Index<10100>, number>>
  type testIndex11 = Expect<Equal<Math.Index<1e20>, number>>
  type testIndex12 = Expect<Equal<Math.Index<-10000>, number>>
  type testIndex13 = Expect<Equal<Math.Index<-100000>, number>>

  type testPosition1 = Expect<Equal<Math.Position<-1000 | 2>, 0 | 2>>
  type testPosition2 = Expect<Equal<Math.Position<-0.5>, number>>
  type testPosition3 = Expect<Equal<Math.Position<1000>, number>>
  type testPosition4 = Expect<Equal<Math.Position<10000>, number>>
  type testPosition5 = Expect<Equal<Math.Position<1e20>, number>>
  type testPosition6 = Expect<Equal<Math.Position<-10000>, 0>>
}

test('dummy test', () => expect(true).toBe(true))
