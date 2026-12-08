import type { IsStringLiteral } from '../internal/literals.js'

/**
 * Splits a string into an array of substrings.
 * A delimiter at the end of the string leaves a trailing empty string, and a union of delimiters gives the union of each split.
 * T: The string to split.
 * delimiter: The delimiter.
 */
export type Split<
  T extends string,
  delimiter extends string = '',
> = IsStringLiteral<T | delimiter> extends true
  ? delimiter extends unknown
    ? T extends `${infer first}${delimiter}${infer rest}`
      ? [first, ...Split<rest, delimiter>]
      : T extends ''
        ? delimiter extends ''
          ? []
          : ['']
        : [T]
    : never
  : string[]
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
