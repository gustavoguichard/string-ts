import { type ReplaceKeys, replaceKeys } from './replace-keys.js'

namespace TypeTransforms {
  type test = Expect<
    Equal<
      ReplaceKeys<
        {
          'some-value': { 'deep-nested': true }
          'other-value': true
        },
        'some-',
        ''
      >,
      { value: { 'deep-nested': true }; 'other-value': true }
    >
  >
  type testWithUnion = Expect<
    Equal<
      ReplaceKeys<Record<'foo' | 'bar', string>, 'oo', 'izz'>,
      Record<'fizz' | 'bar', string>
    >
  >
  type test2 = Expect<
    Equal<
      ReplaceKeys<Record<'some nice string', string>, RegExp, '-'>,
      Record<string, string>
    >
  >
  type test3 = Expect<
    Equal<ReplaceKeys<Record<string, string>, ' ', '-'>, Record<string, string>>
  >
  type test4 = Expect<
    Equal<
      ReplaceKeys<Record<Uppercase<string>, string>, ' ', '-'>,
      Record<string, string>
    >
  >
  type test5 = Expect<
    Equal<
      ReplaceKeys<Record<'some nice string', string>, string, '-'>,
      Record<string, string>
    >
  >
  type test6 = Expect<
    Equal<
      ReplaceKeys<Record<'some nice string', string>, ' ', string>,
      Record<string, string>
    >
  >
}

namespace RareInputTests {
  type test1 = Expect<
    Equal<ReplaceKeys<{ ab: 1; '': 2 }, '', '_'>, { [x: string]: 1 | 2 }>
  >
  type test2 = Expect<
    Equal<ReplaceKeys<{ a_b: 1; c_d: 2 }, '_', '$&$&'>, { [x: string]: 1 | 2 }>
  >
}

test('replaceKeys', () => {
  const expected = {
    some: { deepNested: { value: true } },
    value: true,
  }
  const result = replaceKeys(
    {
      some: { deepNested: { value: true } },
      other_value: true,
    },
    'other_',
    ''
  )
  expect(result).toEqual(expected)
  type test = Expect<Equal<typeof result, typeof expected>>
})

test('replaceKeys with an empty lookup gives string keys', () => {
  const result = replaceKeys({ ab: 1, '': 2 } as const, '', '_')
  expect(result).toEqual({ _ab: 1, _: 2 })
  type test = Expect<Equal<typeof result, { [x: string]: 1 | 2 }>>
})
