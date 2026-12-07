import type { Words } from './words.js'
import { words } from './words.js'

namespace WordsTests {
  type test1 = Expect<
    Equal<
      Words<' someWeird-cased$*String1986Foo Bar obj.items[0]'>,
      [
        'some',
        'Weird',
        'cased',
        '$*',
        'String',
        '1986',
        'Foo',
        'Bar',
        'obj',
        'items',
        '0',
      ]
    >
  >
  type test2 = Expect<Equal<Words<string>, string[]>>
  type test3 = Expect<Equal<Words<'abc def', string>, string[]>>
  type test4 = Expect<Equal<Words<'abc def', ' ', string>, string[]>>
  type test5 = Expect<
    Equal<Words<"Where's the leak ma'am">, ["Where's", 'the', 'leak', "ma'am"]>
  >
}

namespace ApostropheTests {
  type test1 = Expect<Equal<Words<"'9 A">, ["'9", 'A']>>
  type test2 = Expect<Equal<Words<"9's">, ["9's"]>>
  type test3 = Expect<Equal<Words<"x'1'y">, ["x'1'y"]>>
  type test4 = Expect<Equal<Words<"a1'">, ['a', "1'"]>>
  type test5 = Expect<Equal<Words<"a'$">, ["a'$"]>>
  type test6 = Expect<Equal<Words<"$'a">, ["$'a"]>>
  type test7 = Expect<Equal<Words<"'@foo">, ["'@", 'foo']>>
  type test8 = Expect<Equal<Words<"@'#">, ["@'#"]>>
  type test9 = Expect<Equal<Words<"a'Bc">, ["a'Bc"]>>
  type test10 = Expect<Equal<Words<"HELLO'World">, ["HELLO'World"]>>
  type test11 = Expect<Equal<Words<"AB'CDe">, ["AB'C", 'De']>>
  type test12 = Expect<Equal<Words<"aB'Cd">, ['a', "B'Cd"]>>
  type test13 = Expect<Equal<Words<"rock'n'roll">, ["rock'n'roll"]>>
  type test14 = Expect<Equal<Words<"'">, ["'"]>>
  type test15 = Expect<Equal<Words<"''">, ["''"]>>
  type test16 = Expect<Equal<Words<"'9" | "don't">, ["'9"] | ["don't"]>>
}

type Mutable<Type> = {
  -readonly [Key in keyof Type]: Type[Key]
}

describe('words', () => {
  test('it splits words at separators', () => {
    const expected = [
      'one',
      'two',
      'three',
      'four',
      'five',
      'six',
      'seven',
      'eight',
      'nine',
      'ten',
    ] as const
    const result = words(
      '[one] two-three/four.five(six){seven}|eight_nine\\ten'
    )
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, Mutable<typeof expected>>>
  })

  test('it splits words at digits', () => {
    const expected = ['2', 'Weird', 'Cased', '1986', 'Foo'] as const
    const result = words('2WeirdCased1986Foo')
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, Mutable<typeof expected>>>
  })

  test('it splits words at special chars', () => {
    const expected = ['$', '2', 'Weird', 'Cased', '@@', 'Foo'] as const
    const result = words('$2WeirdCased@@Foo')
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, Mutable<typeof expected>>>
  })

  test('it splits words at casing', () => {
    const expected = ['some', 'Weird', 'Cased', 'STRING', 'Foo'] as const
    const result = words('someWeirdCasedSTRINGFoo')
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, Mutable<typeof expected>>>
  })

  test('it preserves apostrophes', () => {
    const expected = ["Where's", 'the', 'leak', "ma'am"] as const
    const result = words("Where's the leak ma'am")
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, Mutable<typeof expected>>>
  })

  test('it keeps apostrophes inside their word next to digits', () => {
    const expected = ["'9", 'A', "9's", 'x', "1'"] as const
    const result = words("'9 A 9's x1'")
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, Mutable<typeof expected>>>
  })

  test('it keeps apostrophes inside their word next to special chars', () => {
    const expected = ["a'$", "$'a", "'@", 'foo'] as const
    const result = words("a'$ $'a '@foo")
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, Mutable<typeof expected>>>
  })

  test('it keeps apostrophes inside their word next to casing changes', () => {
    const expected = ["a'Bc", "HELLO'World", "AB'C", 'De'] as const
    const result = words("a'Bc HELLO'World AB'CDe")
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, Mutable<typeof expected>>>
  })

  test('it keeps apostrophes inside the words of each union member', () => {
    const data = "'9" as "'9" | "don't"
    const result = words(data)
    expect(result).toEqual(["'9"])
    type test = Expect<Equal<typeof result, ["'9"] | ["don't"]>>
  })

  test('it combines all of the rules above and trims the word', () => {
    const expected = [
      'some',
      'Weird',
      'cased',
      '$*',
      'String',
      '1986',
      'Foo',
      'Bar',
    ] as const
    const result = words(' someWeird-cased$*String1986Foo Bar ')
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, Mutable<typeof expected>>>
  })
})
