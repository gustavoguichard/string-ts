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
  type testOptionalBrand = Expect<
    Equal<Math.NormalizeIndex<number & { __brand?: 'i' }>, number>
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

enum Offset {
  Zero,
  One,
  Two,
}
enum NegativeOffset {
  MinusOne = -1,
}
enum FractionalOffset {
  Half = 0.5,
  OneAndHalf = 1.5,
}
declare enum ComputedOffset {
  Length,
}
enum ExtremeOffset {
  Huge = 1e21,
  Infinite = 1 / 0,
  MinusInfinite = -1 / 0,
}

namespace EnumTest {
  type testIndex1 = Expect<Equal<Math.NormalizeIndex<Offset.Zero>, 0>>
  type testIndex2 = Expect<Equal<Math.NormalizeIndex<Offset.Two>, 2>>
  type testIndex3 = Expect<Equal<Math.NormalizeIndex<Offset>, 0 | 1 | 2>>
  type testIndex4 = Expect<
    Equal<Math.NormalizeIndex<NegativeOffset.MinusOne>, -1>
  >
  type testIndex5 = Expect<Equal<Math.NormalizeIndex<FractionalOffset.Half>, 0>>
  type testIndex6 = Expect<
    Equal<Math.NormalizeIndex<FractionalOffset.OneAndHalf>, 1>
  >
  type testIndex8 = Expect<Equal<Math.NormalizeIndex<Offset.One | 5>, 1 | 5>>
  type testIndex9 = Expect<
    Equal<Math.NormalizeIndex<ComputedOffset.Length>, number>
  >
  type testIndex10 = Expect<
    Equal<Math.NormalizeIndex<ExtremeOffset.Huge>, 1e999>
  >
  type testIndex11 = Expect<
    Equal<Math.NormalizeIndex<ExtremeOffset.Infinite>, 1e999>
  >
  type testIndex12 = Expect<
    Equal<Math.NormalizeIndex<ExtremeOffset.MinusInfinite>, -1e999>
  >

  type testPosition1 = Expect<
    Equal<Math.NormalizePosition<NegativeOffset.MinusOne>, 0>
  >
  type testPosition2 = Expect<
    Equal<Math.NormalizePosition<FractionalOffset.OneAndHalf>, 1>
  >
  type testPosition3 = Expect<Equal<Math.NormalizePosition<Offset>, 0 | 1 | 2>>
  type testPosition4 = Expect<
    Equal<Math.NormalizePosition<ExtremeOffset.MinusInfinite>, 0>
  >
  type testPosition5 = Expect<
    Equal<Math.NormalizePosition<ComputedOffset.Length>, number>
  >

  type testIsNegative1 = Expect<Equal<Math.IsNegative<Offset.Two>, false>>
  type testIsNegative2 = Expect<
    Equal<Math.IsNegative<NegativeOffset.MinusOne>, true>
  >
  type testIsNegative3 = Expect<
    Equal<Math.IsNegative<ComputedOffset.Length>, boolean>
  >
  type testIsNegative4 = Expect<Equal<Math.IsNegative<number>, boolean>>
}

namespace WidenBrandedTest {
  type Index = number & { __brand: 'Index' }
  type test1 = Expect<Equal<Math.WidenBranded<Index>, number>>
  type test2 = Expect<Equal<Math.WidenBranded<Index | 2>, number>>
  type test3 = Expect<
    Equal<Math.WidenBranded<Index | undefined>, number | undefined>
  >
  type test4 = Expect<Equal<Math.WidenBranded<1 | 2>, 1 | 2>>
  type test5 = Expect<Equal<Math.WidenBranded<2 | undefined>, 2 | undefined>>
  type test6 = Expect<Equal<Math.WidenBranded<Offset>, Offset>>
  type test7 = Expect<Equal<Math.WidenBranded<number>, number>>
}

test('dummy test', () => expect(true).toBe(true))
