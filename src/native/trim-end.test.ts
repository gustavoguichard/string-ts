import { type TrimEnd, trimEnd } from './trim-end.js'

namespace TypeTests {
  type test1 = Expect<Equal<TrimEnd<' some nice string '>, ' some nice string'>>
  type test2 = Expect<Equal<TrimEnd<string>, string>>
  type test3 = Expect<Equal<TrimEnd<Uppercase<string>>, Uppercase<string>>>
  type test4 = Expect<
    Equal<TrimEnd<`on${Capitalize<string>} `>, `on${Capitalize<string>}`>
  >
  type test5 = Expect<Equal<TrimEnd<`hey, ${string}  `>, `hey, ${string}`>>
}

namespace WhitespaceTests {
  type test1 = Expect<Equal<TrimEnd<'hello '>, 'hello'>>
  type test2 = Expect<Equal<TrimEnd<'hello\t'>, 'hello'>>
  type test3 = Expect<Equal<TrimEnd<'hello\n'>, 'hello'>>
  type test4 = Expect<Equal<TrimEnd<'hello\r'>, 'hello'>>
  type test5 = Expect<Equal<TrimEnd<'hello\v'>, 'hello'>>
  type test6 = Expect<Equal<TrimEnd<'hello\f'>, 'hello'>>
  type test7 = Expect<Equal<TrimEnd<' \t\n\r\v\fhello'>, ' \t\n\r\v\fhello'>>
  type test8 = Expect<Equal<TrimEnd<' \t\n hello \r\n'>, ' \t\n hello'>>
  type test9 = Expect<
    Equal<
      TrimEnd<'hello\t' | '\fworld \r\n' | 'foo'>,
      'hello' | '\fworld' | 'foo'
    >
  >
  type test10 = Expect<Equal<TrimEnd<`${string}\r\n`>, string>>
}

describe('trimEnd', () => {
  test('should trim the end of a string at both type level and runtime level', () => {
    const data = ' some nice string '
    const result = trimEnd(data)
    expect(result).toEqual(' some nice string')
    type test = Expect<Equal<typeof result, ' some nice string'>>
  })

  test('should trim every ASCII whitespace character at the end', () => {
    const space = trimEnd(' hello ')
    const tab = trimEnd('\thello\t')
    const newline = trimEnd('\nhello\n')
    const carriageReturn = trimEnd('\rhello\r')
    const verticalTab = trimEnd('\vhello\v')
    const formFeed = trimEnd('\fhello\f')
    expect(space).toEqual(' hello')
    expect(tab).toEqual('\thello')
    expect(newline).toEqual('\nhello')
    expect(carriageReturn).toEqual('\rhello')
    expect(verticalTab).toEqual('\vhello')
    expect(formFeed).toEqual('\fhello')
    type test1 = Expect<Equal<typeof space, ' hello'>>
    type test2 = Expect<Equal<typeof tab, '\thello'>>
    type test3 = Expect<Equal<typeof newline, '\nhello'>>
    type test4 = Expect<Equal<typeof carriageReturn, '\rhello'>>
    type test5 = Expect<Equal<typeof verticalTab, '\vhello'>>
    type test6 = Expect<Equal<typeof formFeed, '\fhello'>>
  })

  test('should trim runs of mixed whitespace at the end', () => {
    const result = trimEnd(' \t\n hello \r\n\v\f\t ')
    expect(result).toEqual(' \t\n hello')
    type test = Expect<Equal<typeof result, ' \t\n hello'>>
  })

  test('should trim each member of a union on its own', () => {
    const data = '\fworld \r\n' as 'hello\t' | '\fworld \r\n'
    const result = trimEnd(data)
    expect(result).toEqual('\fworld')
    type test = Expect<Equal<typeof result, 'hello' | '\fworld'>>
  })

  test('should keep a non-literal string as string', () => {
    const result = trimEnd('hello \n' as string)
    expect(result).toEqual('hello')
    type test = Expect<Equal<typeof result, string>>
  })
})
