import type { IsStringLiteral } from '../internal/literals.js'

/**
 * Replaces all the occurrences of a string with another string.
 * sentence: The sentence to replace.
 * lookup: The lookup string to be replaced.
 * replacement: The replacement string.
 */
export type ReplaceAll<
  sentence extends string,
  lookup extends string | RegExp,
  replacement extends string = '',
> = lookup extends string
  ? IsStringLiteral<lookup | sentence | replacement> extends true
    ? sentence extends `${infer rest}${lookup}${infer rest2}`
      ? `${rest}${replacement}${ReplaceAll<rest2, lookup, replacement>}`
      : sentence
    : string
  : string // Regex used, can't preserve literal

/**
 * A strongly-typed version of `String.prototype.replaceAll`.
 * @param sentence the sentence to replace.
 * @param lookup the lookup string to be replaced. A string lookup is matched literally in every runtime, including the polyfill for runtimes older than ES2021.
 * @param replacement the replacement string.
 * @returns the replaced string in both type level and runtime.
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

  const regex = isRegExp(lookup)
    ? lookup.global
      ? lookup
      : new RegExp(lookup, `${lookup.flags}g`)
    : new RegExp(String(lookup).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')
  return sentence.replace(regex, replacement) as ReplaceAll<T, S, R>
}

function isRegExp(value: unknown): value is RegExp {
  return Object.prototype.toString.call(value) === '[object RegExp]'
}
