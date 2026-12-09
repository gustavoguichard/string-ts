import type {
  All,
  IsNumberLiteral,
  IsStringLiteral,
} from '../internal/literals.js'
import type { Math } from '../internal/math.js'
import { type Join, join } from '../native/join.js'
import type { Length } from '../native/length.js'
import type { Slice } from '../native/slice.js'

// STRING FUNCTIONS

/**
 * Truncate a string if it's longer than the given maximum length.
 * The last characters of the truncated string are replaced with the omission string which defaults to "...".
 * A negative maximum length gives only the omission.
 * Unions are resolved per member: the result is every outcome of each sentence, length and omission combination.
 * A maximum length that isn't a whole-number literal from -999 to 999, such as `number`, `8.5` or `1000`, gives `string`.
 * T: The sentence to truncate.
 * Size: The maximum length.
 * Omission: The string that replaces the end of a truncated sentence.
 */
export type Truncate<
  T extends string,
  Size extends number,
  Omission extends string = '...',
> = All<[IsStringLiteral<T | Omission>, IsNumberLiteral<Size>]> extends true
  ? T extends unknown
    ? Omission extends unknown
      ? _Truncate<T, Math.Index<Size>, Omission>
      : never
    : never
  : string

type _Truncate<
  T extends string,
  Size extends number,
  Omission extends string,
> = Size extends unknown
  ? number extends Size
    ? string
    : Math.IsNegative<Size> extends true
      ? Omission
      : Math.Subtract<Length<T>, Size> extends 0
        ? T
        : Join<[Slice<T, 0, Math.Subtract<Size, Length<Omission>>>, Omission]>
  : never

/**
 * A strongly typed function to truncate a string if it's longer than the given maximum string length.
 * The last characters of the truncated string are replaced with the omission string which defaults to "...".
 * When the maximum length is smaller than the omission, only the omission is returned.
 * Unions give every possible result. The type is `string` for a length that isn't a whole-number literal from -999 to 999.
 * @param sentence the sentence to truncate.
 * @param length the maximum length of the string.
 * @param omission the string to append to the end of the truncated string.
 * @returns the truncated string
 * @example truncate('Hello, World', 8) // 'Hello...'
 * @example truncate('Hello, World', 2) // '...'
 */
export function truncate<
  T extends string,
  S extends number,
  P extends string = '...',
>(sentence: T, length: S, omission = '...' as P) {
  if (length < 0) return omission as Truncate<T, S, P>
  if (sentence.length <= length) return sentence as Truncate<T, S, P>
  if (length < omission.length) return omission as Truncate<T, S, P>
  return join([
    sentence.slice(0, length - omission.length),
    omission,
  ]) as Truncate<T, S, P>
}
