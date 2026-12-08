import { runInNewContext } from 'node:vm'
import { type ReplaceAll, replaceAll } from './replace-all.js'

namespace TypeTests {
  type test1 = Expect<
    Equal<ReplaceAll<'some nice string', ' ', '-'>, 'some-nice-string'>
  >
  type test2 = Expect<
    Equal<ReplaceAll<'some nice string', RegExp, '-'>, string>
  >
  type test3 = Expect<Equal<ReplaceAll<string, ' ', '-'>, string>>
  type test4 = Expect<Equal<ReplaceAll<Uppercase<string>, ' ', '-'>, string>>
  type test5 = Expect<
    Equal<ReplaceAll<'some nice string', string, '-'>, string>
  >
  type test6 = Expect<
    Equal<ReplaceAll<'some nice string', ' ', string>, string>
  >
  type test7 = Expect<
    Equal<ReplaceAll<'a-b-c' | 'd-e-f', '-', '='>, 'a=b=c' | 'd=e=f'>
  >
}

namespace ReplacementPatternTests {
  type test1 = Expect<Equal<ReplaceAll<'a-b-c', '-', '$&$&'>, 'a--b--c'>>
  type test2 = Expect<Equal<ReplaceAll<'a-b-c', '-', '$$'>, 'a$b$c'>>
  type test3 = Expect<Equal<ReplaceAll<'a-b-c', '-', '$`'>, 'aaba-bc'>>
  type test4 = Expect<Equal<ReplaceAll<'a-b-c', '-', "$'">, 'ab-cbcc'>>
  type test5 = Expect<Equal<ReplaceAll<'a-b-c', '-', '$$&'>, 'a$&b$&c'>>
  type test6 = Expect<Equal<ReplaceAll<'a-b-c', '-', '$$$'>, 'a$$b$$c'>>
  type test7 = Expect<
    Equal<
      ReplaceAll<'a-b-c', '-', '$1|$<n>|$x|$'>,
      'a$1|$<n>|$x|$b$1|$<n>|$x|$c'
    >
  >
  type test8 = Expect<
    Equal<
      ReplaceAll<'a-b-c', '-', "[$`|$&|$'|$$]">,
      'a[a|-|b-c|$]b[a-b|-|c|$]c'
    >
  >
  type test9 = Expect<
    Equal<ReplaceAll<'a-b-c' | 'x-y', '-', '$`'>, 'aaba-bc' | 'xxy'>
  >
  type test10 = Expect<
    Equal<ReplaceAll<'a-b-c', '-', '=' | '$&$&'>, 'a=b=c' | 'a--b--c'>
  >
  type test11 = Expect<Equal<ReplaceAll<string, '-', '$&'>, string>>
  type test12 = Expect<Equal<ReplaceAll<'a-b-c', RegExp, '$&'>, string>>
  type test13 = Expect<
    Equal<
      ReplaceAll<'the quick-brown-fox-jumps-over-lazy-dogs', '-', '<$&|$$|$`>'>,
      'the quick<-|$|the quick>brown<-|$|the quick-brown>fox<-|$|the quick-brown-fox>jumps<-|$|the quick-brown-fox-jumps>over<-|$|the quick-brown-fox-jumps-over>lazy<-|$|the quick-brown-fox-jumps-over-lazy>dogs'
    >
  >
  type test14 = Expect<
    Equal<ReplaceAll<'a-b+c', '-' | '+', '[$&]'>, 'a[-]b+c' | 'a-b[+]c'>
  >
  type test15 = Expect<Equal<ReplaceAll<'$&-x', '-', '$`'>, '$&$&x'>>
  type test16 = Expect<Equal<ReplaceAll<'-a-', '-', "$`$'">, 'a-a-a'>>
  type test17 = Expect<
    Equal<
      ReplaceAll<
        'a-a-a-a-a-a-a-a-a-a-a-a-a-a-a-a-a-a-a-a-a-a-a-a-',
        '-',
        '$&$&'
      >,
      'a--a--a--a--a--a--a--a--a--a--a--a--a--a--a--a--a--a--a--a--a--a--a--a--'
    >
  >
}

namespace EmptyLookupTests {
  type test1 = Expect<Equal<ReplaceAll<'abc', '', '-'>, '-a-b-c-'>>
  type test2 = Expect<Equal<ReplaceAll<'', '', '-'>, '-'>>
  type test3 = Expect<Equal<ReplaceAll<'', ''>, ''>>
  type test4 = Expect<Equal<ReplaceAll<'abc', ''>, 'abc'>>
  type test5 = Expect<Equal<ReplaceAll<'abc', '', '$`|'>, '|aa|bab|cabc|'>>
  type test6 = Expect<Equal<ReplaceAll<'abc', '', "$'|">, 'abc|abc|bc|c|'>>
  type test7 = Expect<Equal<ReplaceAll<'abc', '', '[$&]'>, '[]a[]b[]c[]'>>
  type test8 = Expect<Equal<ReplaceAll<'abc', '', '$$'>, '$a$b$c$'>>
  type test9 = Expect<
    Equal<ReplaceAll<'ab', '', "<$`|$'>">, '<|ab>a<a|b>b<ab|>'>
  >
  type test10 = Expect<Equal<ReplaceAll<'$&', '', '$`'>, '$$&$&'>>
  type test17 = Expect<Equal<ReplaceAll<'$&', '', "$'">, '$&$&&'>>
  type test11 = Expect<Equal<ReplaceAll<'ab', '' | 'b', '-'>, '-a-b-' | 'a-'>>
  type test12 = Expect<Equal<ReplaceAll<'' | 'ab', '', '-'>, '-' | '-a-b-'>>
  type test13 = Expect<
    Equal<ReplaceAll<'ab', '', '$`' | "$'">, 'aabab' | 'ababb'>
  >
  type test14 = Expect<Equal<ReplaceAll<string, '', '-'>, string>>
  type test15 = Expect<Equal<ReplaceAll<'abc', '', string>, string>>
  type test16 = Expect<
    Equal<
      ReplaceAll<
        'abababababababababababababababababababababababababababababababababababababababab',
        '',
        '-'
      >,
      '-a-b-a-b-a-b-a-b-a-b-a-b-a-b-a-b-a-b-a-b-a-b-a-b-a-b-a-b-a-b-a-b-a-b-a-b-a-b-a-b-a-b-a-b-a-b-a-b-a-b-a-b-a-b-a-b-a-b-a-b-a-b-a-b-a-b-a-b-a-b-a-b-a-b-a-b-a-b-a-b-'
    >
  >
}

beforeEach(() => {
  vi.clearAllMocks()
})

describe('replaceAll', () => {
  test('should replace all chars in a string at both type level and runtime level once', () => {
    const data = 'some nice string'
    const result = replaceAll(data, ' ')
    expect(result).toEqual('somenicestring')
    type test = Expect<Equal<typeof result, 'somenicestring'>>
  })

  test('accepts an argument for the replacement', () => {
    const data = 'some nice string'
    const result = replaceAll(data, ' ', '@')
    expect(result).toEqual('some@nice@string')
    type test = Expect<Equal<typeof result, 'some@nice@string'>>
  })

  test('should replace chars but not at type level when using RegExp', () => {
    const data = 'some nice string'
    const result = replaceAll(data, / /g, '-')
    expect(result).toEqual('some-nice-string')
    // Note: `string` instead of `some-nice-string`
    type test = Expect<Equal<typeof result, string>>
  })

  test('interprets the $ replacement patterns like the native method', () => {
    const matched = replaceAll('a-b-c', '-', '$&$&')
    expect(matched).toEqual('a--b--c')
    type test1 = Expect<Equal<typeof matched, 'a--b--c'>>

    const dollar = replaceAll('a-b-c', '-', '$$')
    expect(dollar).toEqual('a$b$c')
    type test2 = Expect<Equal<typeof dollar, 'a$b$c'>>

    const before = replaceAll('a-b-c', '-', '$`')
    expect(before).toEqual('aaba-bc')
    type test3 = Expect<Equal<typeof before, 'aaba-bc'>>

    const after = replaceAll('a-b-c', '-', "$'")
    expect(after).toEqual('ab-cbcc')
    type test4 = Expect<Equal<typeof after, 'ab-cbcc'>>

    const escaped = replaceAll('a-b-c', '-', '$$&')
    expect(escaped).toEqual('a$&b$&c')
    type test5 = Expect<Equal<typeof escaped, 'a$&b$&c'>>

    const literal = replaceAll('a-b-c', '-', '$1|$<n>|$x|$')
    expect(literal).toEqual('a$1|$<n>|$x|$b$1|$<n>|$x|$c')
    type test6 = Expect<Equal<typeof literal, 'a$1|$<n>|$x|$b$1|$<n>|$x|$c'>>
  })

  test('interprets the $ replacement patterns for each union member', () => {
    const sentence = 'a-b-c' as 'a-b-c' | 'x-y'
    const result = replaceAll(sentence, '-', '$`')
    expect(result).toEqual('aaba-bc')
    expect(replaceAll('x-y', '-', '$`')).toEqual('xxy')
    type test1 = Expect<Equal<typeof result, 'aaba-bc' | 'xxy'>>

    const replacement = '$&$&' as '=' | '$&$&'
    const result2 = replaceAll('a-b-c', '-', replacement)
    expect(result2).toEqual('a--b--c')
    expect(replaceAll('a-b-c', '-', '=')).toEqual('a=b=c')
    type test2 = Expect<Equal<typeof result2, 'a=b=c' | 'a--b--c'>>
  })

  test('interprets the $ replacement patterns in a longer sentence', () => {
    const result = replaceAll(
      'the quick-brown-fox-jumps-over-lazy-dogs',
      '-',
      '<$&|$$|$`>'
    )
    const expected =
      'the quick<-|$|the quick>brown<-|$|the quick-brown>fox<-|$|the quick-brown-fox>jumps<-|$|the quick-brown-fox-jumps>over<-|$|the quick-brown-fox-jumps-over>lazy<-|$|the quick-brown-fox-jumps-over-lazy>dogs'
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })
})

describe('replaceAll fallback for runtimes without String.prototype.replaceAll', () => {
  const nativeReplaceAll = String.prototype.replaceAll
  const descriptor = Object.getOwnPropertyDescriptor(
    String.prototype,
    'replaceAll'
  ) as PropertyDescriptor

  function withoutNativeReplaceAll<T>(run: () => T): T {
    Reflect.deleteProperty(String.prototype, 'replaceAll')
    try {
      return run()
    } finally {
      Object.defineProperty(String.prototype, 'replaceAll', descriptor)
    }
  }

  test('runs without the native method and restores it afterwards', () => {
    expect(withoutNativeReplaceAll(() => typeof ''.replaceAll)).toBe(
      'undefined'
    )
    expect(String.prototype.replaceAll).toBe(nativeReplaceAll)
    expect(
      Object.getOwnPropertyDescriptor(String.prototype, 'replaceAll')
    ).toEqual(descriptor)
  })

  test('matches a string lookup literally', () => {
    const results = withoutNativeReplaceAll(() => [
      replaceAll('a.b.c', '.', '-'),
      replaceAll('f(x) + g(x)', '(', '['),
      replaceAll('a*b*c', '*', ''),
      replaceAll('$1 or $2', '$', 'USD '),
      replaceAll('C:\\dir\\file', '\\', '/'),
      replaceAll('[a][b]', '[a]', 'x'),
      replaceAll('abc', '', '-'),
    ])
    expect(results).toEqual([
      'a-b-c',
      'f[x) + g[x)',
      'abc',
      'USD 1 or USD 2',
      'C:/dir/file',
      'x[b]',
      '-a-b-c-',
    ])
  })

  test('keeps the flags of a RegExp lookup', () => {
    const results = withoutNativeReplaceAll(() => [
      replaceAll('aAa', /a/gi, '-'),
      replaceAll('one\ntwo', /^\w/gm, '#'),
    ])
    expect(results).toEqual(['---', '#ne\n#wo'])
  })

  test('keeps the flags of a RegExp lookup from another realm', () => {
    const lookup = runInNewContext('/a/gi') as RegExp
    expect(lookup instanceof RegExp).toBe(false)
    expect(withoutNativeReplaceAll(() => replaceAll('aAa', lookup, '-'))).toBe(
      '---'
    )
  })

  test('throws a TypeError for a RegExp lookup without the g flag, like the native method', () => {
    const cases: [string, RegExp][] = [
      ['a-b-c', /-/],
      ['aAa', /a/i],
      ['aba', /a/y],
      ['', /a/],
      ['aAa', runInNewContext('/a/i') as RegExp],
    ]
    for (const [sentence, lookup] of cases) {
      expect(
        () => Reflect.apply(nativeReplaceAll, sentence, [lookup, '-']),
        `native with ${lookup}`
      ).toThrow(TypeError)
      expect(
        () => withoutNativeReplaceAll(() => replaceAll(sentence, lookup, '-')),
        `fallback with ${lookup}`
      ).toThrow(TypeError)
    }
    expect(String.prototype.replaceAll).toBe(nativeReplaceAll)
  })

  test('leaves a sticky global RegExp lookup in the same state as the native method', () => {
    const run = (replace: (lookup: RegExp) => string) => {
      const lookup = /a/gy
      lookup.lastIndex = 1
      return [replace(lookup), lookup.lastIndex]
    }
    expect(
      withoutNativeReplaceAll(() =>
        run((lookup) => replaceAll('aab', lookup, '-'))
      )
    ).toEqual(
      run((lookup) => Reflect.apply(nativeReplaceAll, 'aab', [lookup, '-']))
    )
  })

  test('returns the same as the native method for a lookup outside the declared types', () => {
    const lookups: [string, unknown][] = [
      ['1', 1],
      ['true', true],
      ['null', null],
      ['undefined', undefined],
      ["new String('.')", new String('.')],
      ["{ toString: () => '.' }", { toString: () => '.' }],
    ]
    const sentences = ['a1b1', 'xtruey', 'xnully', 'xundefinedy', 'a.b.c']

    const results = withoutNativeReplaceAll(() =>
      lookups.flatMap(([label, lookup]) =>
        sentences.map((sentence) => {
          let actual: string
          try {
            actual = replaceAll(sentence, lookup as string, '-')
          } catch (error) {
            actual = String(error)
          }
          const expected: string = Reflect.apply(nativeReplaceAll, sentence, [
            lookup,
            '-',
          ])
          return { label, sentence, actual, expected }
        })
      )
    )

    expect(results).toHaveLength(30)
    for (const { label, sentence, actual, expected } of results) {
      expect(actual, `lookup ${label} in '${sentence}'`).toBe(expected)
    }
    expect(
      withoutNativeReplaceAll(() => [
        replaceAll('a1b1', 1 as unknown as string, '-'),
        replaceAll('xtruey', true as unknown as string, '-'),
        replaceAll('xnully', null as unknown as string, '-'),
      ])
    ).toEqual(['a-b-', 'x-y', 'x-y'])
  })

  test('returns the same as the native method for every string lookup', () => {
    const alphabet = ['a', '.', '$', '\\', '(', ']', '*']
    const sentences = ['']
    for (let length = 1; length <= 3; length++) {
      for (const prefix of sentences.filter((s) => s.length === length - 1)) {
        for (const char of alphabet) sentences.push(`${prefix}${char}`)
      }
    }
    const lookups = [
      '',
      'a',
      '.',
      '*',
      '+',
      '?',
      '^',
      '$',
      '{',
      '}',
      '(',
      ')',
      '|',
      '[',
      ']',
      '\\',
      '/',
      '-',
      'a.',
      '.*',
      '$&',
      '$$',
      '\\d',
      '\\\\',
      '[a]',
      '(a',
      'a{2}',
      '^a',
      'a$',
      'a|b',
      '(?:a)',
    ]
    for (const lookup of lookups) {
      sentences.push(`x${lookup}y${lookup}${lookup}z`)
    }
    const replacements = [
      '',
      '-',
      '$',
      '$$',
      '$&',
      '$`',
      "$'",
      '$1',
      '$<n>',
      '\\',
      '\\$&',
      "[$`|$&|$'|$$]",
    ]

    let compared = 0
    const mismatches = withoutNativeReplaceAll(() => {
      const found: string[][] = []
      for (const sentence of sentences) {
        for (const lookup of lookups) {
          for (const replacement of replacements) {
            const expected = nativeReplaceAll.call(
              sentence,
              lookup,
              replacement
            )
            let actual: string
            try {
              actual = replaceAll(sentence, lookup, replacement)
            } catch (error) {
              actual = String(error)
            }
            if (actual !== expected) {
              found.push([sentence, lookup, replacement, actual, expected])
            }
            compared++
          }
        }
      }
      return found
    })

    expect(compared).toBe(160_332)
    expect({
      count: mismatches.length,
      first: mismatches.slice(0, 5),
    }).toEqual({ count: 0, first: [] })
  })

  test('returns the same as the native method for a global RegExp lookup', () => {
    const lookups = [
      /a/g,
      /a/gi,
      /\./g,
      /(a)(b)?/g,
      /(?<n>a)/g,
      /^a/gm,
      /(?:)/g,
    ]
    const sentences = ['', 'a', 'aA.a', 'ab\naB', 'a.b.a']
    const replacements = ['-', '$1', '$2', '$<n>', '$&$&', '$`', "$'", '$$']

    const results = withoutNativeReplaceAll(() => {
      const found: {
        case: string
        actual: string
        expected: string
      }[] = []
      for (const lookup of lookups) {
        for (const sentence of sentences) {
          for (const replacement of replacements) {
            found.push({
              case: `${lookup} (source ${JSON.stringify(lookup.source)}, flags '${lookup.flags}') on ${JSON.stringify(sentence)} with ${JSON.stringify(replacement)}`,
              actual: replaceAll(sentence, lookup, replacement),
              expected: Reflect.apply(nativeReplaceAll, sentence, [
                lookup,
                replacement,
              ]),
            })
          }
        }
      }
      return found
    })

    expect(results).toHaveLength(280)
    for (const { case: name, actual, expected } of results) {
      expect(actual, name).toBe(expected)
    }
  })
})

describe('replaceAll polyfill', () => {
  const replaceAllPlaceholder = String.prototype.replaceAll

  beforeAll(() => {
    // @ts-expect-error
    String.prototype.replaceAll = undefined
  })

  afterAll(() => {
    String.prototype.replaceAll = replaceAllPlaceholder
  })

  test('it works through a polyfill', () => {
    const spy = vi.spyOn(String.prototype, 'replace')
    const data = 'some nice string'
    const result = replaceAll(data, ' ', '@')
    expect(result).toEqual('some@nice@string')
    expect(spy).toHaveBeenCalledWith(/ /g, '@')
  })

  test('it interprets the $ replacement patterns like the native method', () => {
    expect(replaceAll('a-b-c', '-', '$&$&')).toEqual('a--b--c')
    expect(replaceAll('a-b-c', '-', '$$')).toEqual('a$b$c')
    expect(replaceAll('a-b-c', '-', '$`')).toEqual('aaba-bc')
    expect(replaceAll('a-b-c', '-', "$'")).toEqual('ab-cbcc')
    expect(replaceAll('a-b-c', '-', '$$&')).toEqual('a$&b$&c')
    expect(replaceAll('a-b-c', '-', '$1|$<n>|$x|$')).toEqual(
      'a$1|$<n>|$x|$b$1|$<n>|$x|$c'
    )
  })
})

describe('replaceAll with an empty lookup', () => {
  test('inserts the replacement around every character like the native method', () => {
    const result = replaceAll('abc', '', '-')
    expect(result).toEqual('-a-b-c-')
    type test1 = Expect<Equal<typeof result, '-a-b-c-'>>

    const empty = replaceAll('', '', '-')
    expect(empty).toEqual('-')
    type test2 = Expect<Equal<typeof empty, '-'>>
  })

  test('interprets the $ replacement patterns for each empty match', () => {
    const before = replaceAll('abc', '', '$`|')
    expect(before).toEqual('|aa|bab|cabc|')
    type test1 = Expect<Equal<typeof before, '|aa|bab|cabc|'>>

    const all = replaceAll('ab', '', "<$`|$&|$'|$$>")
    expect(all).toEqual('<||ab|$>a<a||b|$>b<ab|||$>')
    type test2 = Expect<Equal<typeof all, '<||ab|$>a<a||b|$>b<ab|||$>'>>
  })

  test('keeps the empty lookup as a member of a union', () => {
    const lookup = '' as '' | 'b'
    const result = replaceAll('ab', lookup, '-')
    expect(result).toEqual('-a-b-')
    expect(replaceAll('ab', 'b', '-')).toEqual('a-')
    type test = Expect<Equal<typeof result, '-a-b-' | 'a-'>>
  })
})
