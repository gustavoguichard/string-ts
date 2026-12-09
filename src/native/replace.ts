import type { IsStringLiteral } from '../internal/literals.js'
import type { ReplacementPattern } from '../internal/replacement.js'

/**
 * Replaces the first occurrence of a string with another string.
 * An empty lookup, or a replacement with a `$$`, `$&`, `` $` `` or `$'` pattern, gives `string`.
 * sentence: The sentence to replace.
 * lookup: The lookup string to be replaced.
 * replacement: The replacement string.
 * @example Replace<'a-b-c', '-', '='> // 'a=b-c'
 * @example Replace<'a-b-c', '-', '$&$&'> // string
 */
export type Replace<
  sentence extends string,
  lookup extends string | RegExp,
  replacement extends string = '',
> = lookup extends string
  ? IsStringLiteral<lookup | sentence | replacement> extends true
    ? lookup extends ''
      ? string
      : replacement extends ReplacementPattern
        ? string
        : sentence extends `${infer rest}${lookup}${infer rest2}`
          ? `${rest}${replacement}${rest2}`
          : sentence
    : string
  : string // Regex used, can't preserve literal
/**
 * A strongly-typed version of `String.prototype.replace`.
 * @param sentence the sentence to replace.
 * @param lookup the lookup string to be replaced.
 * @param replacement the replacement string. Its `$$`, `$&`, `` $` `` and `$'` patterns work as in the native method, and the type is then `string`.
 * @returns the replaced string in both type level and runtime. The type is `string` for an empty lookup.
 * @example replace('hello world', 'l', '1') // 'he1lo world'
 */
export function replace<
  T extends string,
  S extends string | RegExp,
  R extends string = '',
>(sentence: T, lookup: S, replacement: R = '' as R) {
  return sentence.replace(lookup, replacement) as Replace<T, S, R>
}
