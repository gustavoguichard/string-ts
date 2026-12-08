import { type CamelCase, camelCase } from '../utils/word-case/camel-case.js'
import { type Words, words } from '../utils/words.js'
import type {
  All,
  Any,
  IsBooleanLiteral,
  IsNumberLiteral,
  IsStringLiteral,
  IsStringLiteralArray,
} from './literals.js'

namespace LiteralsTests {
  // IsNumberLiteral
  type testINL1 = Expect<Equal<true, IsNumberLiteral<5>>>
  type testINL2 = Expect<Equal<false, IsNumberLiteral<number>>>

  // IsBooleanLiteral
  type testIBL1 = Expect<Equal<IsBooleanLiteral<true>, true>>
  type testIBL2 = Expect<Equal<IsBooleanLiteral<false>, true>>
  type testIBL3 = Expect<Equal<IsBooleanLiteral<boolean>, false>>

  // Any
  type testAny1 = Expect<Equal<Any<[true, false]>, true>>
  type testAny2 = Expect<Equal<Any<[true, boolean]>, true>>
  type testAny3 = Expect<Equal<Any<[false, boolean]>, false>>
  type testAny4 = Expect<Equal<Any<[false, false]>, false>>
  type testAny5 = Expect<Equal<Any<[]>, false>>
  type testAny6 = Expect<Equal<Any<boolean[]>, false>>

  // All
  type testAll1 = Expect<Equal<All<[true, true]>, true>>
  type testAll2 = Expect<Equal<All<[true, false]>, false>>
  type testAll3 = Expect<Equal<All<[true, boolean]>, false>>
  type testAll4 = Expect<Equal<All<[false, boolean]>, false>>
  type testAll5 = Expect<Equal<All<[false, false]>, false>>
  type testAll6 = Expect<Equal<All<[]>, true>>
  type testAll7 = Expect<Equal<All<boolean[]>, false>>

  // IsStringLiteral
  type testISL1 = Expect<Equal<true, IsStringLiteral<'foo'>>>
  type testISL2 = Expect<Equal<true, IsStringLiteral<Uppercase<'foo'>>>>
  type testISL3 = Expect<
    Equal<false, IsStringLiteral<Uppercase<`foo${string}`>>>
  >
  type testISL4 = Expect<Equal<false, IsStringLiteral<`foo${string}`>>>
  type testISL5 = Expect<Equal<false, IsStringLiteral<`foo${number}`>>>
  type testISL6 = Expect<Equal<false, IsStringLiteral<string>>>
  type testISL7 = Expect<Equal<false, IsStringLiteral<Lowercase<string>>>>
  type testISL8 = Expect<
    Equal<false, IsStringLiteral<Uppercase<Lowercase<string>>>>
  >
  type testISL9 = Expect<Equal<true, IsStringLiteral<'abc' | 'def'>>>
  type testISL10 = Expect<Equal<true, IsStringLiteral<Capitalize<'abc'>>>>
  type testISL11 = Expect<Equal<true, IsStringLiteral<Uncapitalize<'abc'>>>>
  type testISL12 = Expect<Equal<false, IsStringLiteral<`${string}abc`>>>
  type testISL13 = Expect<
    Equal<false, IsStringLiteral<'abc' | Uppercase<string>>>
  >
  type testISL14 = Expect<Equal<true, IsStringLiteral<`${boolean}bar`>>>
  type testISL15 = Expect<Equal<true, IsStringLiteral<`${undefined}bar`>>>
  type testISL16 = Expect<Equal<true, IsStringLiteral<`${null}bar`>>>
  type testISL17 = Expect<Equal<false, IsStringLiteral<`${number}`>>>

  // IsStringLiteralArray
  type testISLA1 = Expect<Equal<IsStringLiteralArray<['foo', 'bar']>, true>>
  type testISLA2 = Expect<Equal<IsStringLiteralArray<string[]>, false>>
  type testISLA3 = Expect<
    Equal<IsStringLiteralArray<['abc', 'def', string]>, false>
  >
}

namespace IsStringLiteralStrictTests {
  type Brand = { __brand: 'x' }
  type LongLiteral =
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.'

  type testLiteral1 = Expect<Equal<IsStringLiteral<''>, true>>
  type testLiteral2 = Expect<Equal<IsStringLiteral<'a'>, true>>
  type testLiteral3 = Expect<Equal<IsStringLiteral<'7'>, true>>
  type testLiteral4 = Expect<Equal<IsStringLiteral<'!'>, true>>
  type testLiteral5 = Expect<Equal<IsStringLiteral<' \t\n'>, true>>
  type testLiteral6 = Expect<Equal<IsStringLiteral<'$&$`${x}'>, true>>
  type testLiteral7 = Expect<Equal<IsStringLiteral<"it's">, true>>
  type testLiteral8 = Expect<Equal<IsStringLiteral<'C:\\temp'>, true>>
  type testLiteral9 = Expect<Equal<IsStringLiteral<'aBc-D_e f'>, true>>
  type testLiteral10 = Expect<Equal<IsStringLiteral<LongLiteral>, true>>
  type testLiteral11 = Expect<Equal<IsStringLiteral<'' | 'a' | 'B'>, true>>
  type testLiteral12 = Expect<Equal<IsStringLiteral<never>, true>>
  type testLiteral13 = Expect<Equal<IsStringLiteral<any>, false>>

  type testAnyHole1 = Expect<Equal<IsStringLiteral<`a${any}`>, false>>
  type testAnyHole2 = Expect<Equal<IsStringLiteral<`${any}x`>, false>>
  type testAnyHole3 = Expect<Equal<IsStringLiteral<`${any}`>, false>>
  type testAnyHole4 = Expect<Equal<IsStringLiteral<`a${any}b`>, false>>
  type testAnyHole5 = Expect<Equal<IsStringLiteral<`${any}-${any}`>, false>>
  type testAnyHole6 = Expect<Equal<IsStringLiteral<'q' | `${any}x`>, false>>
  type testAnyHole7 = Expect<
    Equal<IsStringLiteral<Uppercase<`a${any}`>>, false>
  >
  type testAnyHole8 = Expect<Equal<IsStringLiteral<Uppercase<any>>, false>>

  type testBrand1 = Expect<Equal<IsStringLiteral<string & Brand>, false>>
  type testBrand2 = Expect<Equal<IsStringLiteral<string & {}>, false>>
  type testBrand3 = Expect<
    Equal<IsStringLiteral<'a' | (string & Brand)>, false>
  >
  type testBrand4 = Expect<Equal<IsStringLiteral<`a${string}` & Brand>, false>>
  type testBrand5 = Expect<
    Equal<IsStringLiteral<Uppercase<string> & Brand>, false>
  >
  type testBrand6 = Expect<Equal<IsStringLiteral<`a${string & Brand}`>, false>>
  type testBrand7 = Expect<Equal<IsStringLiteral<'b' & Brand>, false>>
  type testBrand8 = Expect<Equal<IsStringLiteral<('a' | 'b') & Brand>, false>>
  type testBrand9 = Expect<Equal<IsStringLiteral<'' & Brand>, false>>
  type testBrand10 = Expect<Equal<IsStringLiteral<'a' | ('b' & Brand)>, false>>

  type testArray1 = Expect<Equal<IsStringLiteralArray<['a', `${any}x`]>, false>>
  type testArray2 = Expect<
    Equal<IsStringLiteralArray<['a', string & Brand]>, false>
  >
  type testArray3 = Expect<Equal<IsStringLiteralArray<['', 'a', 'B']>, true>>

  type testPropertyName1 = Expect<Equal<IsStringLiteral<'constructor'>, true>>
  type testPropertyName2 = Expect<Equal<IsStringLiteral<'toString'>, true>>
  type testPropertyName3 = Expect<
    Equal<IsStringLiteral<'toLocaleString'>, true>
  >
  type testPropertyName4 = Expect<Equal<IsStringLiteral<'valueOf'>, true>>
  type testPropertyName5 = Expect<
    Equal<IsStringLiteral<'hasOwnProperty'>, true>
  >
  type testPropertyName6 = Expect<Equal<IsStringLiteral<'isPrototypeOf'>, true>>
  type testPropertyName7 = Expect<
    Equal<IsStringLiteral<'propertyIsEnumerable'>, true>
  >
  type testPropertyName8 = Expect<
    Equal<IsStringLiteral<'a' | 'toString'>, true>
  >
  type testPropertyName9 = Expect<
    Equal<IsStringLiteral<keyof typeof Object.prototype>, true>
  >
  type testPropertyName10 = Expect<
    Equal<IsStringLiteral<Uncapitalize<'Constructor'>>, true>
  >
  type testPropertyName11 = Expect<Equal<IsStringLiteral<'__proto__'>, true>>
  type testPropertyName12 = Expect<Equal<IsStringLiteral<'length'>, true>>
  type testPropertyName13 = Expect<Equal<IsStringLiteral<'prototype'>, true>>
  type testPropertyName14 = Expect<Equal<IsStringLiteral<'name'>, true>>
  type testPropertyName15 = Expect<
    Equal<IsStringLiteralArray<['constructor', 'valueOf']>, true>
  >
  type testPropertyName16 = Expect<
    Equal<CamelCase<'my constructor'>, 'myConstructor'>
  >
  type testPropertyName17 = Expect<
    Equal<Words<'call toString'>, ['call', 'to', 'String']>
  >
}

describe('words named like Object.prototype members', () => {
  test('camelCase keeps them', () => {
    const result = camelCase('my constructor')
    const expected = 'myConstructor'
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('words keeps them', () => {
    const result = words('call toString')
    expect(result).toEqual(['call', 'to', 'String'])
    type test = Expect<Equal<typeof result, ['call', 'to', 'String']>>
  })
})
