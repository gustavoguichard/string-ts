import type { IsStringLiteral } from '../internal/literals.js'

/**
 * Splits a string into an array of substrings.
 * A delimiter at the end of the string leaves a trailing empty string, and a union of delimiters gives the union of each split.
 * Literals resolve up to 999 pieces (998 characters with an empty delimiter); longer ones are a compile error (TS2589).
 * T: The string to split.
 * delimiter: The delimiter.
 */
export type Split<
  T extends string,
  delimiter extends string = '',
> = IsStringLiteral<T | delimiter> extends true
  ? delimiter extends unknown
    ? _Split<T, delimiter>
    : never
  : string[]

/** Split by a single delimiter, accumulating the pieces in `_result` so TypeScript evaluates it as a tail call (up to 999 pieces) */
type _Split<
  T extends string,
  delimiter extends string,
  _result extends string[] = [],
> = T extends `${infer first}${delimiter}${infer rest}`
  ? IsStringLiteral<rest | delimiter> extends true
    ? _Split<rest, delimiter, [..._result, first]>
    : [..._result, first, ...string[]]
  : T extends ''
    ? delimiter extends ''
      ? _result
      : [..._result, '']
    : [..._result, T]
/**
 * A strongly-typed version of `String.prototype.split`.
 * @param str the string to split.
 * @param delimiter the delimiter.
 * @returns the splitted string in both type level and runtime.
 * @example split('hello world', ' ') // ['hello', 'world']
 * @example split('hello-world-', '-') // ['hello', 'world', '']
 */
export function split<T extends string, D extends string = ''>(
  str: T,
  delimiter: D = '' as D
) {
  return str.split(delimiter) as Split<T, D>
}
