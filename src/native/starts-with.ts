import type {
  All,
  IsNumberLiteral,
  IsStringLiteral,
} from '../internal/literals.js'
import type { Slice } from './slice.js'

/**
 * Checks if a string starts with another string.
 * Like the runtime, a negative position is clamped to 0, a non-integer position
 * is truncated toward zero, and each member of a union of positions is checked
 * on its own. An empty search string always matches, so the result is `true`
 * for `''` even when the position is a `number`.
 * T: The string to check.
 * S: The string to check against.
 * P: The position to start the search.
 * @example
 * type A = StartsWith<'abc', 'b', 1.5> // true
 * type B = StartsWith<'ab', 'a', -1 | 2> // boolean
 */
export type StartsWith<
  T extends string,
  S extends string,
  P extends number = 0,
> = All<[IsStringLiteral<S>, IsNumberLiteral<P>]> extends true
  ? P extends 0
    ? S extends `${infer SHead}${infer SRest}`
      ? T extends `${infer THead}${infer TRest}`
        ? IsStringLiteral<THead | SHead> extends true
          ? THead extends SHead
            ? StartsWith<TRest, SRest>
            : false // Heads weren't equal
          : boolean // THead is non-literal
        : IsStringLiteral<T> extends true // Couldn't split T
          ? false // T ran out, but we still have S
          : boolean // T (or TRest) is not a literal
      : true // Couldn't split S, we've already ruled out non-literal
    : `${P}` extends `-${string}` | `${string}e-${string}` | `0.${string}`
      ? StartsWith<T, S>
      : `${P}` extends `${string}e+${string}` | 'Infinity'
        ? S extends ''
          ? true
          : false
        : `${P}` extends `${infer W extends number}.${string}`
          ? StartsWith<Slice<T, W>, S>
          : StartsWith<Slice<T, P>, S>
  : [string] extends [S]
    ? boolean
    : [S, ''] extends ['', S]
      ? true
      : boolean

/**
 * A strongly-typed version of `String.prototype.startsWith`.
 * @param text the string to search.
 * @param search the string to search with.
 * @returns boolean, whether or not the text string starts with the search string.
 * @example startsWith('abc', 'a') // true
 */
export function startsWith<T extends string, S extends string>(
  text: T,
  search: S
): StartsWith<T, S>
/**
 * A strongly-typed version of `String.prototype.startsWith`.
 * @param text the string to search.
 * @param search the string to search with.
 * @param position the index to start search at. A negative position is treated as 0 and a non-integer position is truncated toward zero. A position that may be `undefined` gives the result of both cases: no position (0) and the given one.
 * @returns boolean, whether or not the text string starts with the search string.
 * @example startsWith('abc', 'b', 1.5) // true
 */
export function startsWith<
  T extends string,
  S extends string,
  P extends number | undefined,
>(text: T, search: S, position: P): StartsWith<T, S, P extends number ? P : 0>
/**
 * The non-literal fallback of `startsWith`, used when the call is indirect
 * (`call`, `apply`, `bind`, a spread position or a higher-order function).
 * @param text the string to search.
 * @param search the string to search with.
 * @param position the index to start search at.
 * @returns boolean, whether or not the text string starts with the search string.
 */
export function startsWith(
  text: string,
  search: string,
  position?: number
): boolean
export function startsWith(text: string, search: string, position = 0) {
  return text.startsWith(search, position)
}

/**
 * Narrows a string-literal union to the members that start with another string.
 * It keeps every member for which `StartsWith` isn't provably `false`, so
 * non-literal members are preserved instead of being narrowed to `never`.
 * T: The union to filter.
 * S: The string to search for.
 * P: The position to start the search.
 */
export type WhenStartsWith<
  T extends string,
  S extends string,
  P extends number = 0,
> = T extends unknown ? (StartsWith<T, S, P> extends false ? never : T) : never

/**
 * A type-guard version of `startsWith`. It narrows the input string to the
 * members of a string-literal union that start with the search string.
 * Unlike `startsWith`, it returns a plain `boolean` (a type predicate can't also
 * surface the literal `true`/`false`), trading that literal for narrowing.
 * @param text the string to search.
 * @param search the string to search with.
 * @returns whether the text starts with the search string, narrowing `text`.
 * @example
 * declare const x: 'HouseCalendar' | 'SenateCalendar'
 * if (startsWithGuard(x, 'House')) {
 *   x // 'HouseCalendar'
 * }
 */
export function startsWithGuard<T extends string, S extends string>(
  text: T,
  search: S
): text is WhenStartsWith<T, S>
/**
 * A type-guard version of `startsWith`. It narrows the input string to the
 * members of a string-literal union that start with the search string.
 * Unlike `startsWith`, it returns a plain `boolean` (a type predicate can't also
 * surface the literal `true`/`false`), trading that literal for narrowing.
 * @param text the string to search.
 * @param search the string to search with.
 * @param position the index to start search at. A negative position is treated as 0 and a non-integer position is truncated toward zero. A position that may be `undefined` keeps the members that match in either case: no position (0) or the given one.
 * @returns whether the text starts with the search string, narrowing `text`.
 * @example
 * declare const x: 'abc' | 'xbc' | 'xyz'
 * if (startsWithGuard(x, 'b', 1.5)) {
 *   x // 'abc' | 'xbc'
 * }
 */
export function startsWithGuard<
  T extends string,
  S extends string,
  P extends number | undefined,
>(
  text: T,
  search: S,
  position: P
): text is WhenStartsWith<T, S, P extends number ? P : 0>
/**
 * The non-literal fallback of `startsWithGuard`, used when the call is indirect
 * (`call`, `apply`, `bind`, a spread position or a higher-order function). It
 * returns a plain `boolean` and does not narrow.
 * @param text the string to search.
 * @param search the string to search with.
 * @param position the index to start search at.
 * @returns whether the text starts with the search string.
 */
export function startsWithGuard(
  text: string,
  search: string,
  position?: number
): boolean
export function startsWithGuard(text: string, search: string, position = 0) {
  return text.startsWith(search, position)
}
