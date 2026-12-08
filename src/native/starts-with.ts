import type { IsStringLiteral } from '../internal/literals.js'
import type { Math } from '../internal/math.js'
import type { Slice } from './slice.js'

/**
 * Checks if a string starts with another string, for each member of a union
 * of texts, searches or positions. It is exact for an omitted or whole-number
 * literal position (a negative one counts as 0) and `boolean` for any other
 * position, such as `number` or `1.5`, unless the search is empty.
 * T: The string to check.
 * S: The string to check against.
 * P: The position to start the search.
 * @example
 * StartsWith<'abc', 'b', 1> // true
 * StartsWith<'abc', 'a' | 'x'> // boolean
 * StartsWith<'abc', 'b', number> // boolean
 */
export type StartsWith<
  T extends string,
  S extends string,
  P extends number | undefined = 0,
> = IsStringLiteral<S> extends true
  ? P extends 0 | undefined
    ? _StartsWith<T, S>
    : Math.Position<P & number> extends infer I extends number
      ? I extends 0
        ? _StartsWith<T, S>
        : _StartsWith<Slice<T, I>, S>
      : never
  : boolean

type _StartsWith<
  T extends string,
  S extends string,
> = S extends `${infer SHead}${infer SRest}`
  ? T extends `${infer THead}${infer TRest}`
    ? IsStringLiteral<THead> extends true
      ? THead extends SHead
        ? _StartsWith<TRest, SRest>
        : false
      : boolean
    : IsStringLiteral<T> extends true
      ? false
      : boolean
  : true

/**
 * A strongly-typed version of `String.prototype.startsWith`.
 * @param text the string to search.
 * @param search the string to search with.
 * @param position the index to start search at. The result is exact for a
 * whole-number literal and `boolean` for any other position.
 * @returns boolean, whether or not the text string starts with the search string.
 * @example startsWith('abc', 'a') // true
 * @example startsWith('abc', 'b', 1) // true
 */
export function startsWith<
  T extends string,
  S extends string,
  P extends number | undefined = 0,
>(text: T, search: S, ...[position]: [] | [position: P]) {
  return text.startsWith(search, position) as StartsWith<T, S, P>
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
 * @param position the index to start search at.
 * @returns whether the text starts with the search string, narrowing `text`.
 * @example
 * declare const x: 'HouseCalendar' | 'SenateCalendar'
 * if (startsWithGuard(x, 'House')) {
 *   x // 'HouseCalendar'
 * }
 */
export function startsWithGuard<
  T extends string,
  S extends string,
  P extends number = 0,
>(text: T, search: S, position = 0 as P): text is WhenStartsWith<T, S, P> {
  return text.startsWith(search, position)
}
