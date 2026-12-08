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
 * A non-integer maximum length is rounded down, a negative one gives only the omission,
 * and a length of `1e999` keeps the whole sentence (the global `Infinity` is typed `number`, which gives `string`).
 * Unions are resolved per member: the result is every outcome of each sentence, length and omission combination.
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
    ? Size extends unknown
      ? Omission extends unknown
        ? _Truncate<T, Size, Omission>
        : never
      : never
    : never
  : string

type _Truncate<
  T extends string,
  Size extends number,
  Omission extends string,
> = `${Size}` extends `-${string}`
  ? Omission
  : _TruncateWhole<T, Math.NormalizeIndex<Size>, Omission>

type _TruncateWhole<
  T extends string,
  Size extends number,
  Omission extends string,
> = `${Size}` extends
  | 'Infinity'
  | `${number}${number}${number}${number}${string}`
  ? T
  : Math.Subtract<Length<T>, Size> extends 0
    ? T
    : Join<[Slice<T, 0, Math.Subtract<Size, Length<Omission>>>, Omission]>

/**
 * A strongly typed function to truncate a string if it's longer than the given maximum string length.
 * The last characters of the truncated string are replaced with the omission string which defaults to "...".
 * When the maximum length is smaller than the omission, only the omission is returned.
 * A non-integer length is rounded down and unions give every possible result.
 * `Infinity` keeps the whole sentence, but it is typed `number`, so the result is typed `string` unless the length is typed `1e999`.
 * @param sentence the sentence to truncate.
 * @param length the maximum length of the string.
 * @param omission the string to append to the end of the truncated string.
 * @returns the truncated string
 * @example truncate('Hello, World', 8) // 'Hello...'
 * @example truncate('Hello, World', 2) // '...'
 * @example truncate('Hello, World', 8.5) // 'Hello...'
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
