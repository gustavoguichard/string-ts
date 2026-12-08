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
 * whole-number literal under 1000 and `boolean` for any other position. A
 * position typed `2 | undefined` is read as `2`.
 * @returns boolean, whether or not the text contains the search string.
 * @example includes('abcde', 'bcd') // true
 * @example includes('abcde', 'bcd', 2) // false
 */
export function includes<
  T extends string,
  S extends string,
  P extends number | undefined = 0,
>(text: T, search: S, position?: P) {
  return text.includes(search, position) as Includes<T, S, P>
}

/**
 * The members of a union of texts for which `Includes` isn't `false`. It is the
 * type `includesGuard` gives its text in the if branch, when it narrows. A member
 * whose result isn't known, such as `string`, is kept as it is.
 * T: The union to filter.
 * S: The string to search for.
 * P: The position to start the search.
 * @example
 * WhenIncludes<'abc' | 'xyz', 'b'> // 'abc'
 * WhenIncludes<string, 'b'> // string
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
 * A type-guard version of `includes`. It narrows a union of literal strings in
 * both branches, to the members that include the search in the true branch and
 * to the others in the false branch. It doesn't narrow when the answer isn't
 * known for some member, for example with a `string` or template text (unless
 * the check is certain, as with an empty search), a `string` search, a union of
 * searches or positions that splits a member, or a position that isn't a
 * whole-number literal under 1000. Both branches then keep the text as it is.
 * It returns a plain `boolean`, as a type predicate can't also surface the
 * literal `true`/`false`.
 * @param text the string to search
 * @param search the string to search with
 * @param position the index to start search at. A position typed
 * `2 | undefined` is read as `2`.
 * @returns whether the text contains the search string, narrowing `text`.
 * @example
 * declare const x: 'HouseCalendar' | 'SenateCalendar' | 'HouseFirstReading'
 * if (includesGuard(x, 'Calendar')) {
 *   x // 'HouseCalendar' | 'SenateCalendar'
 * } else {
 *   x // 'HouseFirstReading'
 * }
 */
export function includesGuard<
  T extends string,
  S extends string,
  P extends number | undefined = 0,
>(text: T, search: S & _UndecidedIncludes<T, S, P>, position?: P): boolean
export function includesGuard<
  T extends string,
  S extends string,
  P extends number | undefined = 0,
>(text: T, search: S, position?: P): text is WhenIncludes<T, S, P>
export function includesGuard(text: string, search: string, position?: number) {
  return text.includes(search, position)
}
