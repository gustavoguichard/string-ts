import { type Replace, replace } from './replace.js'

namespace TypeTests {
  type test1 = Expect<
    Equal<Replace<'some nice string', ' ', '-'>, 'some-nice string'>
  >
  type test2 = Expect<Equal<Replace<'some nice string', RegExp, '-'>, string>>
  type test3 = Expect<Equal<Replace<string, ' ', '-'>, string>>
  type test4 = Expect<Equal<Replace<Uppercase<string>, ' ', '-'>, string>>
  type test5 = Expect<Equal<Replace<'some nice string', string, '-'>, string>>
  type test6 = Expect<Equal<Replace<'some nice string', ' ', string>, string>>
  type test7 = Expect<Equal<Replace<'a-b' | 'c-d', '-', '='>, 'a=b' | 'c=d'>>
}

namespace ReplacementPatternTests {
  type test1 = Expect<Equal<Replace<'price: X', 'X', '$&5'>, 'price: X5'>>
  type test2 = Expect<Equal<Replace<'a-b', '-', '$$'>, 'a$b'>>
  type test3 = Expect<Equal<Replace<'a-b', '-', '$`'>, 'aab'>>
  type test4 = Expect<Equal<Replace<'a-b', '-', "$'">, 'abb'>>
  type test5 = Expect<Equal<Replace<'a-b', '-', '$$&'>, 'a$&b'>>
  type test6 = Expect<Equal<Replace<'a-b', '-', '$1'>, 'a$1b'>>
  type test7 = Expect<Equal<Replace<'a-b', '-', '$99'>, 'a$99b'>>
  type test8 = Expect<Equal<Replace<'a-b', '-', '$<name>'>, 'a$<name>b'>>
  type test9 = Expect<Equal<Replace<'a-b', '-', '$x'>, 'a$xb'>>
  type test10 = Expect<Equal<Replace<'a-b', '-', 'x$'>, 'ax$b'>>
  type test11 = Expect<Equal<Replace<'a-b', '-', '$'>, 'a$b'>>
  type test12 = Expect<
    Equal<Replace<'a-b', '-', "[$`|$&|$'|$$]">, 'a[a|-|b|$]b'>
  >
  type test13 = Expect<
    Equal<Replace<'ab-cd' | 'x-y', '-', "$'$`">, 'abcdabcd' | 'xyxy'>
  >
  type test14 = Expect<
    Equal<Replace<'a-b', '-', '$&$&' | '$$'>, 'a--b' | 'a$b'>
  >
  type test15 = Expect<
    Equal<Replace<'a-b+c', '-' | '+', '[$&]'>, 'a[-]b+c' | 'a-b[+]c'>
  >
  type test16 = Expect<Equal<Replace<string, '-', '$&'>, string>>
  type test17 = Expect<Equal<Replace<'a-b', RegExp, '$&'>, string>>
  type test18 = Expect<Equal<Replace<'a-b', '-', `$${string}`>, string>>
  type test19 = Expect<Equal<Replace<'a$b', '$', '[$&]'>, 'a[$]b'>>
}

describe('replace', () => {
  test('should replace chars in a string at both type level and runtime level once', () => {
    const data = 'some nice string'
    const result = replace(data, ' ')
    expect(result).toEqual('somenice string')
    type test = Expect<Equal<typeof result, 'somenice string'>>
  })
  test('should replace chars but not at type level when using RegExp', () => {
    const data = 'some nice string'
    const result = replace(data, /nice /)
    expect(result).toEqual('some string')
    type test = Expect<Equal<typeof result, string>>
  })

  test('interprets the $ replacement patterns like the native method', () => {
    const matched = replace('price: X', 'X', '$&5')
    expect(matched).toEqual('price: X5')
    type test1 = Expect<Equal<typeof matched, 'price: X5'>>

    const dollar = replace('a-b', '-', '$$')
    expect(dollar).toEqual('a$b')
    type test2 = Expect<Equal<typeof dollar, 'a$b'>>

    const before = replace('a-b', '-', '$`')
    expect(before).toEqual('aab')
    type test3 = Expect<Equal<typeof before, 'aab'>>

    const after = replace('a-b', '-', "$'")
    expect(after).toEqual('abb')
    type test4 = Expect<Equal<typeof after, 'abb'>>

    const escaped = replace('a-b', '-', '$$&')
    expect(escaped).toEqual('a$&b')
    type test5 = Expect<Equal<typeof escaped, 'a$&b'>>

    const all = replace('a-b', '-', "[$`|$&|$'|$$]")
    expect(all).toEqual('a[a|-|b|$]b')
    type test6 = Expect<Equal<typeof all, 'a[a|-|b|$]b'>>
  })

  test('keeps the other $ sequences literal like the native method', () => {
    const group = replace('a-b', '-', '$1')
    expect(group).toEqual('a$1b')
    type test1 = Expect<Equal<typeof group, 'a$1b'>>

    const named = replace('a-b', '-', '$<name>')
    expect(named).toEqual('a$<name>b')
    type test2 = Expect<Equal<typeof named, 'a$<name>b'>>

    const other = replace('a-b', '-', '$x')
    expect(other).toEqual('a$xb')
    type test3 = Expect<Equal<typeof other, 'a$xb'>>

    const trailing = replace('a-b', '-', 'x$')
    expect(trailing).toEqual('ax$b')
    type test4 = Expect<Equal<typeof trailing, 'ax$b'>>
  })

  test('interprets the $ replacement patterns for each union member', () => {
    const sentence = 'ab-cd' as 'ab-cd' | 'x-y'
    const result = replace(sentence, '-', "$'$`")
    expect(result).toEqual('abcdabcd')
    expect(replace('x-y', '-', "$'$`")).toEqual('xyxy')
    type test1 = Expect<Equal<typeof result, 'abcdabcd' | 'xyxy'>>

    const replacement = '$&$&' as '$&$&' | '$$'
    const result2 = replace('a-b', '-', replacement)
    expect(result2).toEqual('a--b')
    expect(replace('a-b', '-', '$$')).toEqual('a$b')
    type test2 = Expect<Equal<typeof result2, 'a--b' | 'a$b'>>
  })
})
