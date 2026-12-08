import { type TrimStart, trimStart } from './trim-start.js'

namespace TypeTests {
  type test1 = Expect<
    Equal<TrimStart<' some nice string '>, 'some nice string '>
  >
  type test2 = Expect<Equal<TrimStart<string>, string>>
  type test3 = Expect<Equal<TrimStart<Uppercase<string>>, Uppercase<string>>>
  type test4 = Expect<
    Equal<TrimStart<` on${Capitalize<string>}`>, `on${Capitalize<string>}`>
  >
  type test5 = Expect<Equal<TrimStart<`  hey, ${string}`>, `hey, ${string}`>>
}

namespace WhitespaceTests {
  type test1 = Expect<Equal<TrimStart<' hello'>, 'hello'>>
  type test2 = Expect<Equal<TrimStart<'\thello'>, 'hello'>>
  type test3 = Expect<Equal<TrimStart<'\nhello'>, 'hello'>>
  type test4 = Expect<Equal<TrimStart<'\rhello'>, 'hello'>>
  type test5 = Expect<Equal<TrimStart<'\vhello'>, 'hello'>>
  type test6 = Expect<Equal<TrimStart<'\fhello'>, 'hello'>>
  type test7 = Expect<Equal<TrimStart<'hello \t\n\r\v\f'>, 'hello \t\n\r\v\f'>>
  type test8 = Expect<Equal<TrimStart<' \t\n hello \r\n'>, 'hello \r\n'>>
  type test9 = Expect<
    Equal<
      TrimStart<'\thello' | '\n\r world\f' | 'foo'>,
      'hello' | 'world\f' | 'foo'
    >
  >
  type test10 = Expect<Equal<TrimStart<`\t\n${string}`>, string>>
}

describe('trimStart', () => {
  test('should trim the start of a string at both type level and runtime level', () => {
    const data = ' some nice string '
    const result = trimStart(data)
    expect(result).toEqual('some nice string ')
    type test = Expect<Equal<typeof result, 'some nice string '>>
  })

  test('should trim every ASCII whitespace character at the start', () => {
    const space = trimStart(' hello ')
    const tab = trimStart('\thello\t')
    const newline = trimStart('\nhello\n')
    const carriageReturn = trimStart('\rhello\r')
    const verticalTab = trimStart('\vhello\v')
    const formFeed = trimStart('\fhello\f')
    expect(space).toEqual('hello ')
    expect(tab).toEqual('hello\t')
    expect(newline).toEqual('hello\n')
    expect(carriageReturn).toEqual('hello\r')
    expect(verticalTab).toEqual('hello\v')
    expect(formFeed).toEqual('hello\f')
    type test1 = Expect<Equal<typeof space, 'hello '>>
    type test2 = Expect<Equal<typeof tab, 'hello\t'>>
    type test3 = Expect<Equal<typeof newline, 'hello\n'>>
    type test4 = Expect<Equal<typeof carriageReturn, 'hello\r'>>
    type test5 = Expect<Equal<typeof verticalTab, 'hello\v'>>
    type test6 = Expect<Equal<typeof formFeed, 'hello\f'>>
  })

  test('should trim runs of mixed whitespace at the start', () => {
    const result = trimStart(' \t\n\r\v\f hello \r\n')
    expect(result).toEqual('hello \r\n')
    type test = Expect<Equal<typeof result, 'hello \r\n'>>
  })

  test('should trim each member of a union on its own', () => {
    const data = '\n\r world\f' as '\thello' | '\n\r world\f'
    const result = trimStart(data)
    expect(result).toEqual('world\f')
    type test = Expect<Equal<typeof result, 'hello' | 'world\f'>>
  })

  test('should keep a non-literal string as string', () => {
    const result = trimStart('\t hello' as string)
    expect(result).toEqual('hello')
    type test = Expect<Equal<typeof result, string>>
  })
})
