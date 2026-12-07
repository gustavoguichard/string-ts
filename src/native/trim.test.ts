import { type Trim, trim } from './trim.js'

namespace TypeTests {
  type test1 = Expect<Equal<Trim<' some nice string '>, 'some nice string'>>
  type test2 = Expect<Equal<Trim<string>, string>>
  type test3 = Expect<Equal<Trim<Uppercase<string>>, Uppercase<string>>>
  type test4 = Expect<
    Equal<Trim<` on${Capitalize<string>} `>, `on${Capitalize<string>}`>
  >
}

namespace WhitespaceTests {
  type test1 = Expect<Equal<Trim<' hello'>, 'hello'>>
  type test2 = Expect<Equal<Trim<'\thello'>, 'hello'>>
  type test3 = Expect<Equal<Trim<'\nhello'>, 'hello'>>
  type test4 = Expect<Equal<Trim<'\rhello'>, 'hello'>>
  type test5 = Expect<Equal<Trim<'\vhello'>, 'hello'>>
  type test6 = Expect<Equal<Trim<'\fhello'>, 'hello'>>
  type test7 = Expect<Equal<Trim<'hello '>, 'hello'>>
  type test8 = Expect<Equal<Trim<'hello\t'>, 'hello'>>
  type test9 = Expect<Equal<Trim<'hello\n'>, 'hello'>>
  type test10 = Expect<Equal<Trim<'hello\r'>, 'hello'>>
  type test11 = Expect<Equal<Trim<'hello\v'>, 'hello'>>
  type test12 = Expect<Equal<Trim<'hello\f'>, 'hello'>>
  type test13 = Expect<Equal<Trim<' hello '>, 'hello'>>
  type test14 = Expect<Equal<Trim<'\thello\t'>, 'hello'>>
  type test15 = Expect<Equal<Trim<'\nhello\n'>, 'hello'>>
  type test16 = Expect<Equal<Trim<'\rhello\r'>, 'hello'>>
  type test17 = Expect<Equal<Trim<'\vhello\v'>, 'hello'>>
  type test18 = Expect<Equal<Trim<'\fhello\f'>, 'hello'>>
  type test19 = Expect<Equal<Trim<' \t\n hello \r\n'>, 'hello'>>
  type test20 = Expect<Equal<Trim<'\v\f\thello\tworld\n\r '>, 'hello\tworld'>>
  type test21 = Expect<
    Equal<
      Trim<'\thello\n' | ' \r\nworld\f\v' | 'foo'>,
      'hello' | 'world' | 'foo'
    >
  >
  type test22 = Expect<Equal<Trim<`\t${string}\n`>, string>>
}

describe('trim', () => {
  test('should trim a string at both type level and runtime level', () => {
    const data = ' some nice string '
    const result = trim(data)
    expect(result).toEqual('some nice string')
    type test = Expect<Equal<typeof result, 'some nice string'>>
  })

  test('should trim every ASCII whitespace character at the start', () => {
    const space = trim(' hello')
    const tab = trim('\thello')
    const newline = trim('\nhello')
    const carriageReturn = trim('\rhello')
    const verticalTab = trim('\vhello')
    const formFeed = trim('\fhello')
    expect([
      space,
      tab,
      newline,
      carriageReturn,
      verticalTab,
      formFeed,
    ]).toEqual(['hello', 'hello', 'hello', 'hello', 'hello', 'hello'])
    type test1 = Expect<Equal<typeof space, 'hello'>>
    type test2 = Expect<Equal<typeof tab, 'hello'>>
    type test3 = Expect<Equal<typeof newline, 'hello'>>
    type test4 = Expect<Equal<typeof carriageReturn, 'hello'>>
    type test5 = Expect<Equal<typeof verticalTab, 'hello'>>
    type test6 = Expect<Equal<typeof formFeed, 'hello'>>
  })

  test('should trim every ASCII whitespace character at the end', () => {
    const space = trim('hello ')
    const tab = trim('hello\t')
    const newline = trim('hello\n')
    const carriageReturn = trim('hello\r')
    const verticalTab = trim('hello\v')
    const formFeed = trim('hello\f')
    expect([
      space,
      tab,
      newline,
      carriageReturn,
      verticalTab,
      formFeed,
    ]).toEqual(['hello', 'hello', 'hello', 'hello', 'hello', 'hello'])
    type test1 = Expect<Equal<typeof space, 'hello'>>
    type test2 = Expect<Equal<typeof tab, 'hello'>>
    type test3 = Expect<Equal<typeof newline, 'hello'>>
    type test4 = Expect<Equal<typeof carriageReturn, 'hello'>>
    type test5 = Expect<Equal<typeof verticalTab, 'hello'>>
    type test6 = Expect<Equal<typeof formFeed, 'hello'>>
  })

  test('should trim every ASCII whitespace character on both sides', () => {
    const space = trim(' hello ')
    const tab = trim('\thello\t')
    const newline = trim('\nhello\n')
    const carriageReturn = trim('\rhello\r')
    const verticalTab = trim('\vhello\v')
    const formFeed = trim('\fhello\f')
    expect([
      space,
      tab,
      newline,
      carriageReturn,
      verticalTab,
      formFeed,
    ]).toEqual(['hello', 'hello', 'hello', 'hello', 'hello', 'hello'])
    type test1 = Expect<Equal<typeof space, 'hello'>>
    type test2 = Expect<Equal<typeof tab, 'hello'>>
    type test3 = Expect<Equal<typeof newline, 'hello'>>
    type test4 = Expect<Equal<typeof carriageReturn, 'hello'>>
    type test5 = Expect<Equal<typeof verticalTab, 'hello'>>
    type test6 = Expect<Equal<typeof formFeed, 'hello'>>
  })

  test('should trim runs of mixed whitespace and keep inner whitespace', () => {
    const mixed = trim(' \t\n hello \r\n')
    const inner = trim('\v\f\thello\tworld\n\r ')
    expect(mixed).toEqual('hello')
    expect(inner).toEqual('hello\tworld')
    type test1 = Expect<Equal<typeof mixed, 'hello'>>
    type test2 = Expect<Equal<typeof inner, 'hello\tworld'>>
  })

  test('should trim each member of a union on its own', () => {
    const data = ' \r\nworld\f\v' as '\thello\n' | ' \r\nworld\f\v'
    const result = trim(data)
    expect(result).toEqual('world')
    type test = Expect<Equal<typeof result, 'hello' | 'world'>>
  })

  test('should keep a non-literal string as string', () => {
    const result = trim('\t hello\n' as string)
    expect(result).toEqual('hello')
    type test = Expect<Equal<typeof result, string>>
  })
})
