import type { Math } from '../internal/math.js'
import type { Reverse } from '../utils/reverse.js'
import type { Length } from './length.js'
import type { Slice } from './slice.js'
import type { StartsWith } from './starts-with.js'

/**
 * Checks if a string ends with another string, for each member of a union of
 * texts, searches or positions, each text against its own length when the
 * position is omitted. It is exact for an omitted or whole-number literal
 * position under 1000 and `boolean` for any other position, such as `number`,
 * `1.5` or `1000`, unless the search is empty. A negative position counts as 0, like the
 * native method, so only an empty search string matches.
 * T: The string to check.
 * S: The string to check against.
 * P: The position the search should end.
 * @example
 * EndsWith<'abc', 'b', 2> // true
 * EndsWith<'abc', 'a', -1> // false
 * EndsWith<'abc', 'c', number> // boolean
 */
export type EndsWith<
  T extends string,
  S extends string,
  P extends number | undefined = undefined,
> = P extends number
  ? Math.Position<P> extends infer I extends number
    ? number extends I
      ? StartsWith<string, S>
      : StartsWith<Reverse<Slice<T, 0, I>>, Reverse<S>>
    : never
  : StartsWith<Reverse<T>, Reverse<S>>

/**
 * A strongly-typed version of `String.prototype.endsWith`.
 * @param text the string to search.
 * @param search the string to search with.
 * @param position the index the search should end at. A negative position is
 * clamped to 0, so only an empty search string matches. The result is exact
 * for a whole-number literal under 1000 and `boolean` for any other position.
 * @returns boolean, whether or not the text string ends with the search string.
 * @example endsWith('abc', 'c') // true
 * @example endsWith('abc', '', -1) // true
 */
export function endsWith<
  T extends string,
  S extends string,
  P extends number | undefined = undefined,
>(
  text: T,
  search: S,
  ...position: [] | [position: P] | [position?: P]
): EndsWith<T, S, P>
export function endsWith<
  T extends string,
  S extends string,
  P extends number | undefined = Length<T>,
>(
  text: T,
  search: S,
  ...position: [] | [position: P] | [position?: P]
): EndsWith<T, S, P>
export function endsWith(text: string, search: string, position?: number) {
  return text.endsWith(search, position)
}

/**
 * The type `endsWithGuard` narrows its text to: the members for which
 * `EndsWith` isn't `false`. A member whose result isn't known, such as
 * `string`, is kept as it is.
 * T: The union to filter.
 * S: The string to search for.
 * P: The position the search should end.
 * @example
 * WhenEndsWith<'abc' | 'xyz', 'c'> // 'abc'
 * WhenEndsWith<string, 'c'> // string
 */
export type WhenEndsWith<
  T extends string,
  S extends string,
  P extends number | undefined = undefined,
> = T extends unknown ? (EndsWith<T, S, P> extends false ? never : T) : never

type _UndecidedEndsWith<
  T extends string,
  S extends string,
  P extends number | undefined,
> = T extends unknown
  ? boolean extends EndsWith<T, S, P>
    ? unknown
    : never
  : never

/**
 * A type-guard version of `endsWith`. It narrows a union of literal strings in
 * both branches, to the members that end with the search in the true branch and
 * to the others in the false branch. It doesn't narrow when the answer isn't
 * known for some member, for example with a `string` or template text (unless
 * the check is certain, as with an empty search), a `string` search, a union of
 * searches or positions that splits a member, or a position that isn't a
 * whole-number literal under 1000. Both branches then keep the text as it is.
 * It returns a plain `boolean`, as a type predicate can't also surface the
 * literal `true`/`false`.
 * @param text the string to search.
 * @param search the string to search with.
 * @param position the index the search should end at. A negative position is
 * clamped to 0, so only an empty search string matches.
 * @returns whether the text ends with the search string, narrowing `text`.
 * @example
 * declare const x: 'HouseCalendar' | 'HouseFirstReading'
 * if (endsWithGuard(x, 'Calendar')) {
 *   x // 'HouseCalendar'
 * } else {
 *   x // 'HouseFirstReading'
 * }
 */
export function endsWithGuard<
  T extends string,
  S extends string,
  P extends number | undefined = undefined,
>(
  text: T,
  search: S & _UndecidedEndsWith<T, S, P>,
  ...position: [] | [position: P] | [position?: P]
): boolean
export function endsWithGuard<
  T extends string,
  S extends string,
  P extends number | undefined = undefined,
>(
  text: T,
  search: S,
  ...position: [] | [position: P] | [position?: P]
): text is WhenEndsWith<T, S, P>
export function endsWithGuard(text: string, search: string, position?: number) {
  return text.endsWith(search, position)
}
