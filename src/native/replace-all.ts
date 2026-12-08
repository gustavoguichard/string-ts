import type { IsStringLiteral } from '../internal/literals.js'
import type { ApplyReplacementPatterns } from '../internal/replacement.js'

type ReplaceAllLiteral<
  sentence extends string,
  lookup extends string,
  replacement extends string,
  before extends string = '',
  result extends string = '',
> = sentence extends `${infer rest}${lookup}${infer rest2}`
  ? ReplaceAllLiteral<
      rest2,
      lookup,
      replacement,
      `${before}${rest}${lookup}`,
      `${result}${rest}${ApplyReplacementPatterns<replacement, lookup, `${before}${rest}`, rest2>}`
    >
  : `${result}${sentence}`

type ReplaceAllEmptyLookup<
  sentence extends string,
  replacement extends string,
  before extends string = '',
  result extends string = '',
> = sentence extends `${infer char}${infer rest}`
  ? ReplaceAllEmptyLookup<
      rest,
      replacement,
      `${before}${char}`,
      `${result}${ApplyReplacementPatterns<replacement, '', before, sentence>}${char}`
    >
  : `${result}${ApplyReplacementPatterns<replacement, '', before, ''>}`

/**
 * Replaces all the occurrences of a string with another string.
 * An empty lookup matches before every character and at the end of the sentence, so the replacement is inserted at each of those positions, like the native method does.
 * The literal is resolved for up to 998 matches in a sentence; beyond that TypeScript reports the type as excessively deep.
 * sentence: The sentence to replace.
 * lookup: The lookup string to be replaced.
 * replacement: The replacement string.
 * @example ReplaceAll<'abc', '', '-'> // '-a-b-c-'
 */
export type ReplaceAll<
  sentence extends string,
  lookup extends string | RegExp,
  replacement extends string = '',
> = lookup extends string
  ? IsStringLiteral<lookup | sentence | replacement> extends true
    ? replacement extends string
      ? lookup extends ''
        ? ReplaceAllEmptyLookup<sentence, replacement>
        : ReplaceAllLiteral<sentence, lookup, replacement>
      : never
    : string
  : string // Regex used, can't preserve literal

/**
 * A strongly-typed version of `String.prototype.replaceAll`.
 * @param sentence the sentence to replace.
 * @param lookup the lookup string to be replaced. A string lookup is matched literally in every runtime, including the polyfill for runtimes older than ES2021. A RegExp lookup needs the `g` flag.
 * @param replacement the replacement string.
 * @returns the replaced string in both type level and runtime.
 * @throws a TypeError when the lookup is a RegExp without the `g` flag, as the native method does.
 * @example replaceAll('hello world', 'l', '1') // 'he11o wor1d'
 */
export function replaceAll<
  T extends string,
  S extends string | RegExp,
  R extends string = '',
>(sentence: T, lookup: S, replacement: R = '' as R) {
  // Only supported in ES2021+
  if (typeof sentence.replaceAll === 'function') {
    return sentence.replaceAll(lookup, replacement) as ReplaceAll<T, S, R>
  }

  if (isRegExp(lookup)) {
    if (!lookup.global) {
      throw new TypeError('replaceAll must be called with a global RegExp')
    }
    return sentence.replace(lookup, replacement) as ReplaceAll<T, S, R>
  }

  const regex = new RegExp(
    String(lookup).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
    'g'
  )
  return sentence.replace(regex, replacement) as ReplaceAll<T, S, R>
}

function isRegExp(value: unknown): value is RegExp {
  return Object.prototype.toString.call(value) === '[object RegExp]'
}
