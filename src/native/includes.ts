import type { IsStringLiteral } from '../internal/literals.js'
import type { Math } from '../internal/math.js'
import type { Slice } from './slice.js'

/**
 * Checks if a string includes another string, for each member of a union of
 * texts, searches or positions. It is exact for an omitted or whole-number
 * literal position (a negative one counts as 0) and `boolean` for any other
 * position, such as `number` or `1.5`, unless the search is empty.
 * T: The string to check.
 * S: The string to check against.
 * P: The position to start the search.
 * @example
 * Includes<'abc', 'b', 1> // true
 * Includes<'abc', 'a' | 'x'> // boolean
 * Includes<'abc', 'b', number> // boolean
 */
export type Includes<
  T extends string,
  S extends string,
  P extends number | undefined = 0,
> = P extends 0 | undefined
  ? _Includes<T, S>
  : Math.Position<P & number> extends infer I extends number
    ? I extends 0
      ? _Includes<T, S>
      : _Includes<Slice<T, I>, S>
    : never

type _Includes<T extends string, S extends string> = S extends unknown
  ? IsStringLiteral<S> extends true
    ? T extends `${string}${S}${string}`
      ? true
      : IsStringLiteral<T> extends true
        ? false
        : boolean
    : boolean
  : never

/**
 * A strongly-typed version of `String.prototype.includes`.
 * @param text the string to search
 * @param search the string to search with
 * @param position the index to start search at. The result is exact for a
 * whole-number literal and `boolean` for any other position.
 * @returns boolean, whether or not the text contains the search string.
 * @example includes('abcde', 'bcd') // true
 * @example includes('abcde', 'bcd', 2) // false
 */
export function includes<
  T extends string,
  S extends string,
  P extends number | undefined = 0,
>(text: T, search: S, ...[position]: [] | [position: P]) {
  return text.includes(search, position) as Includes<T, S, P>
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
 * @param position the index to start search at
 * @returns whether the text contains the search string, narrowing `text`.
 * @example
 * declare const x: 'HouseCalendar' | 'SenateCalendar' | 'HouseFirstReading'
 * if (includesGuard(x, 'Calendar')) {
 *   x // 'HouseCalendar' | 'SenateCalendar'
 * }
 */
export function includesGuard<
  T extends string,
  S extends string,
  P extends number = 0,
>(text: T, search: S, position = 0 as P): text is WhenIncludes<T, S, P> {
  return text.includes(search, position)
}
