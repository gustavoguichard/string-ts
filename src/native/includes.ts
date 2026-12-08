import type { IsNumberLiteral, IsStringLiteral } from '../internal/literals.js'
import type { Slice } from './slice.js'

/**
 * Checks if a string includes another string, like `String.prototype.includes`.
 * Each member of a union of texts, searches or positions is checked on its own,
 * so the result is `boolean` when the members disagree.
 * A negative position is clamped to 0 and a non-integer one is truncated.
 * T: The string to check.
 * S: The string to search for.
 * P: The position to start the search.
 * @example
 * type A = Includes<'abcde', 'bcd'> // true
 * type B = Includes<'abcde', 'a', 1.5> // false
 * type C = Includes<'ab', 'ab' | 'ba'> // boolean
 */
export type Includes<
  T extends string,
  S extends string,
  P extends number = 0,
> = string extends T | S
  ? boolean
  : T extends unknown
    ? S extends unknown
      ? P extends unknown
        ? _Includes<T, S, P>
        : never
      : never
    : never

type _Includes<
  T extends string,
  S extends string,
  P extends number,
> = IsNumberLiteral<P> extends true
  ? `${P}` extends '0' | `0.${string}` | `-${string}` | `${string}e-${string}`
    ? _IncludesAt<T, S>
    : `${P}` extends `${string}e+${string}` | 'Infinity'
      ? _IncludesAt<'', S>
      : `${P}` extends `${infer W extends number}.${string}`
        ? _IncludesAt<Slice<T, W>, S>
        : _IncludesAt<Slice<T, P>, S>
  : S extends ''
    ? true
    : _IncludesAt<T, S> extends false
      ? false
      : boolean

type _IncludesAt<
  T extends string,
  S extends string,
> = IsStringLiteral<S> extends true
  ? _IncludesLiteral<T, S>
  : _IncludesSegments<T, S>

type _IncludesLiteral<
  T extends string,
  S extends string,
> = T extends `${string}${S}${string}`
  ? true
  : IsStringLiteral<T> extends true
    ? false
    : T extends Uppercase<T>
      ? S extends Uppercase<S>
        ? boolean
        : false
      : T extends Lowercase<T>
        ? S extends Lowercase<S>
          ? boolean
          : false
        : boolean

type _IncludesSegments<
  T extends string,
  S extends string,
  _segment extends string = '',
> = S extends `${infer head}${infer rest}`
  ? IsStringLiteral<head> extends true
    ? _IncludesSegments<T, rest, `${_segment}${head}`>
    : _IncludesLiteral<T, _segment> extends false
      ? false
      : _IncludesSegments<T, rest>
  : _IncludesLiteral<T, _segment> extends false
    ? false
    : boolean

/**
 * A strongly-typed version of `String.prototype.includes`.
 * @param text the string to search
 * @param search the string to search with
 * @returns boolean, whether or not the text contains the search string.
 * @example
 * includes('abcde', 'bcd') // true
 */
export function includes<T extends string, S extends string>(
  text: T,
  search: S
): Includes<T, S>
/**
 * A strongly-typed version of `String.prototype.includes`.
 * @param text the string to search
 * @param search the string to search with
 * @param position the index to start search at. A negative position is clamped to 0 and a non-integer one is truncated, as in the native method. A position that may be `undefined` gives the result of both cases.
 * @returns boolean, whether or not the text contains the search string.
 * @example
 * includes('abcde', 'bcd', 1.5) // true
 * includes('abcde', 'a', 1.5) // false
 */
export function includes<
  T extends string,
  S extends string,
  P extends number | undefined,
>(text: T, search: S, position: P): Includes<T, S, P extends number ? P : 0>
/**
 * The fallback of `includes` for indirect calls, such as `call`, `apply` or a
 * spread position, where the literal arguments are not known.
 * @param text the string to search
 * @param search the string to search with
 * @param position the index to start search at
 * @returns boolean, whether or not the text contains the search string.
 */
export function includes(
  text: string,
  search: string,
  position?: number
): boolean
export function includes(text: string, search: string, position = 0) {
  return text.includes(search, position)
}

/**
 * Narrows a string-literal union to the members that include another string.
 * It keeps every member for which `Includes` isn't provably `false`, so
 * non-literal members are preserved instead of being narrowed to `never`.
 * T: The union to filter.
 * S: The string to search for.
 * P: The position to start the search.
 */
export type WhenIncludes<
  T extends string,
  S extends string,
  P extends number = 0,
> = T extends unknown ? (Includes<T, S, P> extends false ? never : T) : never

/**
 * A type-guard version of `includes`. It narrows the input string to the
 * members of a string-literal union that include the search string.
 * Unlike `includes`, it returns a plain `boolean` (a type predicate can't also
 * surface the literal `true`/`false`), trading that literal for narrowing.
 * @param text the string to search
 * @param search the string to search with
 * @returns whether the text contains the search string, narrowing `text`.
 * @example
 * declare const x: 'HouseCalendar' | 'SenateCalendar' | 'HouseFirstReading'
 * if (includesGuard(x, 'Calendar')) {
 *   x // 'HouseCalendar' | 'SenateCalendar'
 * }
 */
export function includesGuard<T extends string, S extends string>(
  text: T,
  search: S
): text is WhenIncludes<T, S>
/**
 * A type-guard version of `includes`. It narrows the input string to the
 * members of a string-literal union that include the search string.
 * Unlike `includes`, it returns a plain `boolean` (a type predicate can't also
 * surface the literal `true`/`false`), trading that literal for narrowing.
 * @param text the string to search
 * @param search the string to search with
 * @param position the index to start search at. A negative position is clamped to 0 and a non-integer one is truncated, as in the native method. A position that may be `undefined` gives the result of both cases.
 * @returns whether the text contains the search string, narrowing `text`.
 * @example
 * declare const x: 'HouseCalendar' | 'SenateCalendar' | 'HouseFirstReading'
 * if (includesGuard(x, 'Calendar', 6)) {
 *   x // 'SenateCalendar'
 * }
 */
export function includesGuard<
  T extends string,
  S extends string,
  P extends number | undefined,
>(
  text: T,
  search: S,
  position: P
): text is WhenIncludes<T, S, P extends number ? P : 0>
/**
 * The fallback of `includesGuard` for indirect calls, such as `call`, `apply`
 * or a spread position, where the literal arguments are not known. It does not
 * narrow `text`.
 * @param text the string to search
 * @param search the string to search with
 * @param position the index to start search at
 * @returns whether the text contains the search string.
 */
export function includesGuard(
  text: string,
  search: string,
  position?: number
): boolean
export function includesGuard(
  text: string,
  search: string,
  position = 0
): boolean {
  return text.includes(search, position)
}
