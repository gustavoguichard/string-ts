import type { Math } from '../internal/math.js'
import type { Reverse } from '../utils/reverse.js'
import type { Slice } from './slice.js'
import type { StartsWith } from './starts-with.js'

/**
 * Checks if a string ends with another string, for each member of a union of
 * texts, searches or positions, each text against its own length when the
 * position is omitted. It is exact for an omitted or whole-number literal
 * position and `boolean` for any other position, such as `number` or `1.5`,
 * unless the search is empty. A negative position counts as 0, like the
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
 * for a whole-number literal and `boolean` for any other position.
 * @returns boolean, whether or not the text string ends with the search string.
 * @example endsWith('abc', 'c') // true
 * @example endsWith('abc', '', -1) // true
 */
export function endsWith<
  T extends string,
  S extends string,
  P extends number | undefined = undefined,
>(text: T, search: S, ...[position]: [] | [position: P]) {
  return text.endsWith(search, position) as EndsWith<T, S, P>
}

/**
 * Narrows a string-literal union to the members that end with another string.
 * It keeps every member for which `EndsWith` isn't provably `false`, so
 * non-literal members are preserved instead of being narrowed to `never`.
 * When `P` is omitted each member is checked against its own end.
 * T: The union to filter.
 * S: The string to search for.
 * P: The position the search should end.
 */
export type WhenEndsWith<
  T extends string,
  S extends string,
  P extends number | undefined = undefined,
> = T extends unknown ? (EndsWith<T, S, P> extends false ? never : T) : never

/**
 * A type-guard version of `endsWith`. It narrows the input string to the
 * members of a string-literal union that end with the search string.
 * Unlike `endsWith`, it returns a plain `boolean` (a type predicate can't also
 * surface the literal `true`/`false`), trading that literal for narrowing.
 * @param text the string to search.
 * @param search the string to search with.
 * @param position the index the search should end at. A negative position is
 * clamped to 0, so only an empty search string matches.
 * @returns whether the text ends with the search string, narrowing `text`.
 * @example
 * declare const x: 'HouseCalendar' | 'HouseFirstReading'
 * if (endsWithGuard(x, 'Calendar')) {
 *   x // 'HouseCalendar'
 * }
 */
export function endsWithGuard<
  T extends string,
  S extends string,
  P extends number | undefined = undefined,
>(text: T, search: S, position?: P): text is WhenEndsWith<T, S, P> {
  return text.endsWith(search, position)
}
