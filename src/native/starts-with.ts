import type { IsStringLiteral } from '../internal/literals.js'
import type { Math } from '../internal/math.js'
import type { Slice } from './slice.js'

/**
 * Checks if a string starts with another string, for each member of a union
 * of texts, searches or positions. It is exact for an omitted or whole-number
 * literal position under 1000 (a negative one counts as 0) and `boolean` for
 * any other position, such as `number`, `1.5` or `1000`, unless the search is
 * empty.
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
 * whole-number literal under 1000 and `boolean` for any other position. A
 * position typed `2 | undefined` is read as `2`.
 * @returns boolean, whether or not the text string starts with the search string.
 * @example startsWith('abc', 'a') // true
 * @example startsWith('abc', 'b', 1) // true
 */
export function startsWith<
  T extends string,
  S extends string,
  P extends number | undefined = 0,
>(text: T, search: S, position?: P) {
  return text.startsWith(search, position) as StartsWith<T, S, P>
}

/**
 * The members of a union of texts for which `StartsWith` isn't `false`. It is the
 * type `startsWithGuard` gives its text in the if branch, when it narrows. A member
 * whose result isn't known, such as `string`, is kept as it is.
 * T: The union to filter.
 * S: The string to search for.
 * P: The position to start the search.
 * @example
 * WhenStartsWith<'abc' | 'xyz', 'a'> // 'abc'
 * WhenStartsWith<string, 'a'> // string
 */
export type WhenStartsWith<
  T extends string,
  S extends string,
  P extends number | undefined = 0,
> = T extends unknown ? (StartsWith<T, S, P> extends false ? never : T) : never

type _UndecidedStartsWith<
  T extends string,
  S extends string,
  P extends number | undefined,
> = T extends unknown
  ? boolean extends StartsWith<T, S, P>
    ? unknown
    : never
  : never

/**
 * A type-guard version of `startsWith`. It narrows a union of literal strings
 * in both branches, to the members that start with the search in the true
 * branch and to the others in the false branch. It doesn't narrow when the
 * answer isn't known for some member, for example with a `string` or template
 * text (unless the check is certain, as with an empty search), a `string`
 * search, a union of searches or positions that splits a member, or a position
 * that isn't a whole-number literal under 1000. Both branches then keep the
 * text as it is. It returns a plain `boolean`, as a type predicate can't also
 * surface the literal `true`/`false`.
 * @param text the string to search.
 * @param search the string to search with.
 * @param position the index to start search at. A position typed
 * `2 | undefined` is read as `2`.
 * @returns whether the text starts with the search string, narrowing `text`.
 * @example
 * declare const x: 'HouseCalendar' | 'SenateCalendar'
 * if (startsWithGuard(x, 'House')) {
 *   x // 'HouseCalendar'
 * } else {
 *   x // 'SenateCalendar'
 * }
 */
export function startsWithGuard<
  T extends string,
  S extends string,
  P extends number | undefined = 0,
>(text: T, search: S & _UndecidedStartsWith<T, S, P>, position?: P): boolean
export function startsWithGuard<
  T extends string,
  S extends string,
  P extends number | undefined = 0,
>(text: T, search: S, position?: P): text is WhenStartsWith<T, S, P>
export function startsWithGuard(
  text: string,
  search: string,
  position?: number
) {
  return text.startsWith(search, position)
}
