import type { IsStringLiteral } from '../internal/literals.js'
import type { Math } from '../internal/math.js'
import type { Slice } from './slice.js'

/**
 * Checks if a string includes another string, for each member of a union of
 * texts, searches or positions. It is exact for an omitted or whole-number
 * literal position under 1000 (a negative one counts as 0) and `boolean` for
 * any other position, such as `number`, `1.5` or `1000`, unless the search is
 * empty.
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
 * whole-number literal under 1000 and `boolean` for any other position.
 * @returns boolean, whether or not the text contains the search string.
 * @example includes('abcde', 'bcd') // true
 * @example includes('abcde', 'bcd', 2) // false
 */
export function includes<
  T extends string,
  S extends string,
  P extends number | undefined = 0,
>(text: T, search: S, ...[position]: [] | [position: P] | [position?: P]) {
  return text.includes(search, position) as Includes<T, S, P>
}

/**
 * The type `includesGuard` narrows its text to: the members for which
 * `Includes` isn't `false`, with a non-literal member such as `string`
 * narrowed to the strings that include the search.
 * T: The union to filter.
 * S: The string to search for.
 * P: The position to start the search.
 * @example
 * WhenIncludes<'abc' | 'xyz', 'b'> // 'abc'
 * WhenIncludes<string, 'b'> // `${string}b${string}`
 */
export type WhenIncludes<
  T extends string,
  S extends string,
  P extends number | undefined = 0,
> = T extends unknown ? (Includes<T, S, P> extends false ? never : T) : never

type _UndecidedIncludes<
  T extends string,
  S extends string,
  P extends number | undefined,
> = T extends unknown
  ? boolean extends Includes<T, S, P>
    ? unknown
    : never
  : never

/**
 * A type-guard version of `includes`. It narrows the text in both branches,
 * a non-literal text such as `string` to the strings that include the search
 * in the true branch. When a literal member may or may not include it (a
 * non-literal search, or a position that isn't a whole-number literal) it
 * doesn't narrow. It returns a plain `boolean`, as a type predicate can't
 * also surface the literal `true`/`false`.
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
  P extends number | undefined = 0,
>(
  text: T,
  search: S & _UndecidedIncludes<T, S, P>,
  ...position: [] | [position: P] | [position?: P]
): boolean
export function includesGuard<
  T extends string,
  S extends string,
  P extends number | undefined = 0,
>(
  text: T,
  search: S,
  ...position: [] | [position: P] | [position?: P]
): text is WhenIncludes<T, S, P>
export function includesGuard(text: string, search: string, position?: number) {
  return text.includes(search, position)
}
