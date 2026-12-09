import type {
  All,
  IsNumberLiteral,
  IsStringLiteral,
} from '../internal/literals.js'
import type { Math } from '../internal/math.js'
import type { Split } from './split.js'

/**
 * Gets the character at the given index.
 * Like `String.prototype.charAt`, an index that is negative or at/after the string's length gives `''`.
 * Each member of a union of strings or of indices is resolved on its own.
 * An index that isn't a whole-number literal from -999 to 999, such as `number`, `1.5` or `1000`, gives `string`.
 * T: The string to get the character from.
 * index: The index of the character.
 * @example CharAt<'hello', 1> // 'e'
 * @example CharAt<'hello', 5> // ''
 * @example CharAt<'hello', -1> // ''
 * @example CharAt<'hi' | 'hello', 4> // '' | 'o'
 * @example CharAt<'hello', 1.5> // string
 */
export type CharAt<T extends string, index extends number> = All<
  [IsStringLiteral<T>, IsNumberLiteral<index>]
> extends true
  ? T extends unknown
    ? _CharAt<T, Math.Index<index>>
    : never
  : string

type _CharAt<T extends string, index extends number> = index extends unknown
  ? number extends index
    ? string
    : Math.IsNegative<index> extends true
      ? ''
      : Split<T>[index] extends infer char extends string
        ? [char] extends [undefined]
          ? ''
          : char
        : ''
  : never

/**
 * A strongly-typed version of `String.prototype.charAt`.
 * @param str the string to get the character from.
 * @param index the index of the character.
 * @returns the character in both type level and runtime, or `''` when the index is negative or at/after the string's length. The type is `string` for an index that isn't a whole-number literal from -999 to 999.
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
