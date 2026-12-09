import type { IsNumberLiteral, IsStringLiteral } from '../internal/literals.js'
import type { Math } from '../internal/math.js'

/**
 * Slices a string from a startIndex to an endIndex.
 * Negative indices count from the end and are clamped to the start of the string, for each member of a union.
 * An index that isn't a whole-number literal from -999 to 999, such as `number`, `1.5` or `1e21`, gives `string`, however long the string.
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
    ? endIndex extends undefined
      ? number extends Math.Index<startIndex>
        ? string
        : _SliceStart<T, _ClampIndex<T, Math.Index<startIndex>>>
      : number extends Math.Index<startIndex | (endIndex & number)>
        ? string
        : _Slice<
            T,
            _ClampIndex<T, Math.Index<startIndex>>,
            _ClampIndex<T, Math.Index<endIndex & number>>
          >
    : never

type _ClampIndex<T extends string, index extends number> = index extends unknown
  ? IsStringLiteral<T> extends true
    ? Math.GetPositiveIndex<T, index>
    : index
  : never

/** Slice with startIndex and endIndex */
type _Slice<
  T extends string,
  startIndex extends number,
  endIndex extends number,
  _result extends string = '',
> = IsNumberLiteral<startIndex | endIndex> extends true
  ? T extends `${infer head}${infer rest}`
    ? IsStringLiteral<head> extends true
      ? startIndex extends 0
        ? endIndex extends 0
          ? _result
          : _Slice<
              rest,
              0,
              Math.Subtract<Math.GetPositiveIndex<T, endIndex>, 1>,
              `${_result}${head}`
            >
        : _Slice<
            rest,
            Math.Subtract<Math.GetPositiveIndex<T, startIndex>, 1>,
            Math.Subtract<Math.GetPositiveIndex<T, endIndex>, 1>,
            _result
          >
      : startIndex | endIndex extends 0
        ? _result
        : string // Head is non-literal
    : IsStringLiteral<T> extends true // Couldn't be split into head/tail
      ? _result // T ran out
      : startIndex | endIndex extends 0
        ? _result // Eg: Slice<`abc${string}`, 1, 3> -> 'bc'
        : string // Head is non-literal
  : string

/** Slice with startIndex only */
type _SliceStart<
  T extends string,
  startIndex extends number,
  _dropped extends unknown[] = [],
> = startIndex extends unknown
  ? IsNumberLiteral<startIndex> extends true
    ? T extends `${infer head}${infer rest}`
      ? IsStringLiteral<head> extends true
        ? _dropped['length'] extends startIndex
          ? T
          : _SliceStart<rest, startIndex, [..._dropped, unknown]>
        : string
      : IsStringLiteral<T> extends true
        ? ''
        : _dropped['length'] extends startIndex
          ? T
          : string
    : string
  : never

/**
 * A strongly-typed version of `String.prototype.slice`.
 * @param str the string to slice.
 * @param start the start index.
 * @param end the end index.
 * @returns the sliced string in both type level and runtime. The type is
 * `string` for an index that isn't a whole-number literal from -999 to 999.
 * @example slice('hello world', 6) // 'world'
 * @example slice('hello world', -5) // 'world'
 * @example slice('hello world', -20, 5) // 'hello'
 */
export function slice<
  T extends string,
  S extends number = 0,
  E extends number | undefined = undefined,
>(str: T, start: S = 0 as S, end: E = undefined as E) {
  return str.slice(start, end) as Slice<T, S, E>
}
