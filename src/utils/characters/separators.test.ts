import type { IsSeparator } from './separators.js'
import { SEPARATOR_REGEX } from './separators.js'

namespace TypeChecks {
  type test1 = Expect<Equal<IsSeparator<'1'>, false>>
  type test2 = Expect<Equal<IsSeparator<'a'>, false>>
  type test3 = Expect<Equal<IsSeparator<'A'>, false>>
  type test4 = Expect<Equal<IsSeparator<'$'>, false>>
  type test5 = Expect<Equal<IsSeparator<' '>, true>>
  type test6 = Expect<Equal<IsSeparator<'-'>, true>>
  type test7 = Expect<Equal<IsSeparator<'/'>, true>>
  type test8 = Expect<Equal<IsSeparator<'_'>, true>>
  type test9 = Expect<Equal<IsSeparator<'.'>, true>>
  type test10 = Expect<Equal<IsSeparator<string>, boolean>>
  type test11 = Expect<Equal<IsSeparator<Uppercase<string>>, boolean>>
}

namespace WhitespaceChecks {
  type test1 = Expect<Equal<IsSeparator<'\t'>, true>>
  type test2 = Expect<Equal<IsSeparator<'\n'>, true>>
  type test3 = Expect<Equal<IsSeparator<'\r'>, true>>
  type test4 = Expect<Equal<IsSeparator<'\v'>, true>>
  type test5 = Expect<Equal<IsSeparator<'\f'>, true>>
}

describe('SEPARATOR_REGEX', () => {
  test('dummy regex test', () => {
    expect(SEPARATOR_REGEX.test('[test]')).toEqual(true)
    expect(SEPARATOR_REGEX.test('te.st')).toEqual(true)
    expect(SEPARATOR_REGEX.test('te$st')).toEqual(false)
    expect(SEPARATOR_REGEX.test('test')).toEqual(false)
  })

  test('matches every ASCII whitespace character', () => {
    expect('a b\tc\nd\re\vf\fg'.split(SEPARATOR_REGEX)).toEqual([
      'a',
      'b',
      'c',
      'd',
      'e',
      'f',
      'g',
    ])
  })

  test('still matches every other separator and nothing else', () => {
    expect('a[b]c{d}e(f)g|h/i-j\\k_l.m$n'.split(SEPARATOR_REGEX)).toEqual([
      'a',
      'b',
      'c',
      'd',
      'e',
      'f',
      'g',
      'h',
      'i',
      'j',
      'k',
      'l',
      'm$n',
    ])
  })
})
