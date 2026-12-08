import type { Guard } from '../internal/guards.js'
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
 * whole-number literal under 1000 and `boolean` for any other position.
 * @returns boolean, whether or not the text string starts with the search string.
 * @example startsWith('abc', 'a') // true
 * @example startsWith('abc', 'b', 1) // true
 */
export function startsWith<
  T extends string,
  S extends string,
  P extends number | undefined = 0,
>(text: T, search: S, ...[position]: [] | [position: P] | [position?: P]) {
  return text.startsWith(search, position) as StartsWith<T, S, P>
}

/**
 * The type `startsWithGuard` narrows its text to: the members for which
 * `StartsWith` isn't `false`, with a non-literal member such as `string`
 * narrowed to the strings that start with the search (or contain it, for a
 * position after the start).
 * T: The union to filter.
 * S: The string to search for.
 * P: The position to start the search.
 * @example
 * WhenStartsWith<'abc' | 'xyz', 'a'> // 'abc'
 * WhenStartsWith<string, 'a'> // `a${string}`
 */
export type WhenStartsWith<
  T extends string,
  S extends string,
  P extends number | undefined = 0,
> = T extends unknown
  ? Guard.Narrow<T, StartsWith<T, S, P>, _StartsWithPattern<S, P>>
  : never

type _StartsWithPattern<
  S extends string,
  P extends number | undefined,
> = Guard.Pattern<
  S,
  Math.Position<P extends number ? P : 0> extends 0 ? 'start' : 'any'
>

/**
 * A type-guard version of `startsWith`. It narrows the text in both branches,
 * a non-literal text such as `string` to the strings that start with the
 * search in the true branch. When a literal member may or may not start with
 * it (a non-literal search, or a position that isn't a whole-number literal)
 * it doesn't narrow. It returns a plain `boolean`, as a type predicate can't
 * also surface the literal `true`/`false`.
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
  P extends number | undefined = 0,
>(
  text: T,
  search: S &
    Guard.Decided<
      T extends unknown
        ? Guard.Undecided<T, StartsWith<T, S, P>, _StartsWithPattern<S, P>>
        : never
    >,
  ...position: [] | [position: P]
): text is WhenStartsWith<T, S, P>
/** The form of `startsWithGuard` that doesn't narrow. */
export function startsWithGuard(
  text: string,
  search: string,
  position?: number
): boolean
export function startsWithGuard(
  text: string,
  search: string,
  position?: number
) {
  return text.startsWith(search, position)
}
