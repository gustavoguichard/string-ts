import type { IsStringLiteral } from '../internal/literals.js'
import type { Math } from '../internal/math.js'

/**
 * Slices a string from a startIndex to an endIndex.
 * Negative indices count from the end and are clamped to the start of the string, for each member of a union.
 * Indices behave as in the runtime: they can be of any size, and non-integers are truncated toward zero.
 * Slice<'abc', 1000> is '', Slice<'abc', -1000> is 'abc', Slice<'abc', 1, 5000> is 'bc',
 * Slice<'abcde', 1.5> is 'bcde', Slice<'abcde', -1.5> is 'e'.
 * An index typed `number` rather than a literal gives `string`, however long the string.
 * For a template literal type, the literal characters from the start index up to the first non-literal hole are kept.
 * A slice that takes any part of a hole is never a guessed literal: without an end index, a slice that starts before
 * the hole keeps it as a template; otherwise the result is non-literal, usually `string`.
 * Slice<`abc${string}`, 1> is `bc${string}`, Slice<`abc${string}`, 0, 3> is 'abc',
 * Slice<`abc${string}`, 3> and Slice<`abc${string}`, 0, 4> are string.
 * T: The string to slice.
 * startIndex: The start index.
 * endIndex: The end index.
 */
export type Slice<
  T extends string,
  startIndex extends number = 0,
  endIndex extends number | undefined = undefined,
> = [unknown] extends [T]
  ? string
  : T extends unknown
    ? startIndex extends unknown
      ? endIndex extends number
        ? number extends
            | Math.NormalizeIndex<startIndex>
            | Math.NormalizeIndex<endIndex>
          ? string
          : _Slice<T, _ClampIndex<T, startIndex>, _ClampIndex<T, endIndex>>
        : number extends Math.NormalizeIndex<startIndex>
          ? string
          : _SliceStart<T, _ClampIndex<T, startIndex>>
      : never
    : never

type _ClampIndex<T extends string, index extends number> = index extends unknown
  ? IsStringLiteral<T> extends true
    ? Math.GetPositiveIndex<T, Math.NormalizeIndex<index>>
    : Math.NormalizeIndex<index>
  : never

/**
 * Whether indices that went through NormalizeIndex are literals. NormalizeIndex has already
 * turned an enum member into its value and every non-literal or branded number into `number`, so
 * the enum and brand checks of IsNumberLiteral aren't needed here, and leaving them out keeps two generic
 * Slice types, such as `Slice<T, S, number>` and `Slice<T, S, E>`, comparable.
 */
type _IsLiteralIndex<index extends number> = [index] extends [number]
  ? [number] extends [index]
    ? false
    : true
  : false

/** Slice with startIndex and endIndex */
type _Slice<
  T extends string,
  startIndex extends number,
  endIndex extends number,
  _consumed extends unknown[] = [],
  _result extends string = '',
> = _consumed extends []
  ? _IsLiteralIndex<startIndex | endIndex> extends true
    ? _SliceWalk<T, startIndex, endIndex, _consumed, _result>
    : string
  : _SliceWalk<T, startIndex, endIndex, _consumed, _result>

type _SliceWalk<
  T extends string,
  startIndex extends number,
  endIndex extends number,
  _consumed extends unknown[] = [],
  _result extends string = '',
> = T extends `${infer head}${infer rest}`
  ? IsStringLiteral<head> extends true
    ? _consumed['length'] extends startIndex
      ? _consumed['length'] extends endIndex
        ? _result
        : _SliceWalk<
            rest,
            number,
            endIndex,
            [..._consumed, unknown],
            `${_result}${head}`
          >
      : _SliceWalk<
          rest,
          startIndex,
          _consumed['length'] extends endIndex ? number : endIndex,
          [..._consumed, unknown],
          _result
        >
    : _consumed['length'] extends startIndex & endIndex
      ? _result
      : string // Head is non-literal
  : IsStringLiteral<T> extends true // Couldn't be split into head/tail
    ? _result // T ran out
    : _consumed['length'] extends startIndex & endIndex
      ? _result // Eg: Slice<`abc${string}`, 1, 3> -> 'bc'
      : string // Head is non-literal

/** Slice with startIndex only */
type _SliceStart<
  T extends string,
  startIndex extends number,
  _consumed extends unknown[] = [],
> = _consumed extends []
  ? _IsLiteralIndex<startIndex> extends true
    ? _SliceStartWalk<T, startIndex, _consumed>
    : string
  : _SliceStartWalk<T, startIndex, _consumed>

type _SliceStartWalk<
  T extends string,
  startIndex extends number,
  _consumed extends unknown[] = [],
> = T extends `${infer head}${infer rest}`
  ? IsStringLiteral<head> extends true
    ? _consumed['length'] extends startIndex
      ? T
      : _SliceStartWalk<rest, startIndex, [..._consumed, unknown]>
    : string
  : IsStringLiteral<T> extends true
    ? ''
    : _consumed['length'] extends startIndex
      ? T
      : string

/**
 * A strongly-typed version of `String.prototype.slice`.
 * @param str the string to slice.
 * @param start the start index.
 * @param end the end index.
 * @returns the sliced string in both type level and runtime.
 * @example slice('hello world', 6) // 'world'
 * @example slice('hello world', -5) // 'world'
 * @example slice('hello world', -20, 5) // 'hello'
 * @example slice('hello world', 6, 1000) // 'world'
 * @example slice('hello world', 1.5) // 'ello world'
 */
export function slice<
  T extends string,
  S extends number = 0,
  E extends number | undefined = undefined,
>(str: T, start: S = 0 as S, end: E = undefined as E) {
  return str.slice(start, end) as Slice<T, S, E>
}
