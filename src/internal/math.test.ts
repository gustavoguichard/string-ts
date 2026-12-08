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
  type testGetPositiveIndex3 = Expect<Equal<Math.GetPositiveIndex<'abc', 2>, 2>>
  type testGetPositiveIndex4 = Expect<
    Equal<Math.GetPositiveIndex<'abc', -3>, 0>
  >
  type testGetPositiveIndex5 = Expect<
    Equal<Math.GetPositiveIndex<'abc', -5>, 0>
  >
  type testGetPositiveIndex6 = Expect<
    Equal<Math.GetPositiveIndex<'abc', -1000>, 0>
  >
  type testGetPositiveIndex7 = Expect<
    Equal<Math.GetPositiveIndex<'abc', -1e21>, 0>
  >
  type testGetPositiveIndex8 = Expect<
    Equal<Math.GetPositiveIndex<'abc', -1e999>, 0>
  >
  type testGetPositiveIndex9 = Expect<
    Equal<Math.GetPositiveIndex<'abc', 1000>, 1000>
  >
  type testGetPositiveIndex10 = Expect<
    Equal<Math.GetPositiveIndex<'abc', number>, number>
  >
  type testGetPositiveIndex11 = Expect<
    Equal<Math.GetPositiveIndex<string, -1e999>, number>
  >
}

namespace NormalizeIndexTest {
  type testWhole1 = Expect<Equal<Math.NormalizeIndex<0>, 0>>
  type testWhole2 = Expect<Equal<Math.NormalizeIndex<-0>, 0>>
  type testWhole3 = Expect<Equal<Math.NormalizeIndex<3>, 3>>
  type testWhole4 = Expect<Equal<Math.NormalizeIndex<-3>, -3>>
  type testWhole5 = Expect<Equal<Math.NormalizeIndex<5000>, 5000>>
  type testWhole6 = Expect<Equal<Math.NormalizeIndex<-5000>, -5000>>

  type testFraction1 = Expect<Equal<Math.NormalizeIndex<1.5>, 1>>
  type testFraction2 = Expect<Equal<Math.NormalizeIndex<-1.5>, -1>>
  type testFraction3 = Expect<Equal<Math.NormalizeIndex<0.5>, 0>>
  type testFraction4 = Expect<Equal<Math.NormalizeIndex<-0.5>, 0>>
  type testFraction5 = Expect<Equal<Math.NormalizeIndex<2.999>, 2>>
  type testFraction6 = Expect<Equal<Math.NormalizeIndex<1e-7>, 0>>
  type testFraction7 = Expect<Equal<Math.NormalizeIndex<-1e-7>, 0>>

  type testPastTheEnd1 = Expect<Equal<Math.NormalizeIndex<1e21>, 1e999>>
  type testPastTheEnd2 = Expect<Equal<Math.NormalizeIndex<-1e21>, -1e999>>
  type testPastTheEnd3 = Expect<Equal<Math.NormalizeIndex<1.5e300>, 1e999>>
  type testPastTheEnd4 = Expect<Equal<Math.NormalizeIndex<1e999>, 1e999>>
  type testPastTheEnd5 = Expect<Equal<Math.NormalizeIndex<-1e999>, -1e999>>

  type testUnion1 = Expect<Equal<Math.NormalizeIndex<1.5 | -2.5>, 1 | -2>>
  type testUnion2 = Expect<Equal<Math.NormalizeIndex<0.5 | -0.5 | 0>, 0>>
  type testNumber = Expect<Equal<Math.NormalizeIndex<number>, number>>
  type testNever = Expect<Equal<Math.NormalizeIndex<never>, never>>
  type testBranded = Expect<
    Equal<Math.NormalizeIndex<number & { __brand: 'i' }>, number>
  >
  type testBrandedUnion = Expect<
    Equal<Math.NormalizeIndex<(number & { __brand: 'i' }) | 1.5>, number | 1>
  >
}

namespace NormalizePositionTest {
  type testWhole1 = Expect<Equal<Math.NormalizePosition<0>, 0>>
  type testWhole2 = Expect<Equal<Math.NormalizePosition<3>, 3>>
  type testWhole3 = Expect<Equal<Math.NormalizePosition<5000>, 5000>>

  type testNegative1 = Expect<Equal<Math.NormalizePosition<-0>, 0>>
  type testNegative2 = Expect<Equal<Math.NormalizePosition<-3>, 0>>
  type testNegative3 = Expect<Equal<Math.NormalizePosition<-5000>, 0>>
  type testNegative4 = Expect<Equal<Math.NormalizePosition<-1.5>, 0>>
  type testNegative5 = Expect<Equal<Math.NormalizePosition<-1e-7>, 0>>
  type testNegative6 = Expect<Equal<Math.NormalizePosition<-1e21>, 0>>
  type testNegative7 = Expect<Equal<Math.NormalizePosition<-1e999>, 0>>

  type testFraction1 = Expect<Equal<Math.NormalizePosition<1.5>, 1>>
  type testFraction2 = Expect<Equal<Math.NormalizePosition<0.5>, 0>>
  type testFraction3 = Expect<Equal<Math.NormalizePosition<1e-7>, 0>>

  type testPastTheEnd1 = Expect<Equal<Math.NormalizePosition<1e21>, 1e999>>
  type testPastTheEnd2 = Expect<Equal<Math.NormalizePosition<1e999>, 1e999>>

  type testUnion = Expect<
    Equal<Math.NormalizePosition<-1 | 1.5 | 2>, 0 | 1 | 2>
  >
  type testNumber = Expect<Equal<Math.NormalizePosition<number>, number>>
  type testNever = Expect<Equal<Math.NormalizePosition<never>, never>>
  type testBranded = Expect<
    Equal<Math.NormalizePosition<number & { __brand: 'i' }>, number>
  >
}

test('dummy test', () => expect(true).toBe(true))
