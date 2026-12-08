import type {
  All,
  IsNumberLiteral,
  IsStringLiteral,
} from '../internal/literals.js'
import type { Math } from '../internal/math.js'
import type { Split } from './split.js'

/**
 * Gets the character at the given index.
 * Like `String.prototype.charAt`, a non-integer index is truncated toward zero,
 * and an index that is negative or at/after the string's length gives `''`.
 * Each member of a union of strings or of indices is resolved on its own.
 * A non-literal index, or a branded one such as `number & { __brand: 'Index' }`, gives `string`.
 * T: The string to get the character from.
 * index: The index of the character.
 * @example CharAt<'hello', 1> // 'e'
 * @example CharAt<'hello', 5> // ''
 * @example CharAt<'hello', -1> // ''
 * @example CharAt<'hi' | 'hello', 4> // '' | 'o'
 */
export type CharAt<T extends string, index extends number> = All<
  [IsStringLiteral<T>, IsNumberLiteral<index>]
> extends true
  ? T extends unknown
    ? index extends unknown
      ? _CharAt<T, Math.NormalizeIndex<index>>
      : never
    : never
  : string

/** Gets the character of a single literal string at a single whole-number index */
type _CharAt<T extends string, index extends number> = number extends index
  ? string
  : `${index}` extends `-${string}` | 'Infinity'
    ? ''
    : Split<T>[index] extends infer char extends string
      ? [char] extends [undefined]
        ? ''
        : char
      : ''

/**
 * A strongly-typed version of `String.prototype.charAt`.
 * @param str the string to get the character from.
 * @param index the index of the character.
 * @returns the character in both type level and runtime, or `''` when the index is negative or at/after the string's length.
 * @example charAt('hello world', 6) // 'w'
 * @example charAt('hello world', 11) // ''
 * @example charAt('hello world', -1) // ''
 */
export function charAt<T extends string, I extends number>(
  str: T,
  index: I
): CharAt<T, I> {
  return str.charAt(index) as CharAt<T, I>
}
