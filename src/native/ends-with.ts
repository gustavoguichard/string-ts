import type {
  GuardCase,
  GuardContains,
  GuardLiteral,
  GuardNarrow,
  GuardResidue,
  GuardResidueGate,
} from '../internal/guards.js'
import type {
  All,
  IsNumberLiteral,
  IsStringLiteral,
} from '../internal/literals.js'
import type { Math } from '../internal/math.js'
import type { Reverse } from '../utils/reverse.js'
import type { Length } from './length.js'
import type { Slice } from './slice.js'
import type { StartsWith } from './starts-with.js'

/**
 * Checks if a string ends with another string.
 * A negative position is clamped to 0, like the native method, so only an
 * empty search string can match: the result is `true` for `''` and `false`
 * for any other search string, whatever the text is. A non-integer position
 * is truncated toward zero (`2.5` behaves as `2`, `1e-7` as `0`), and a
 * position past the end (such as `1e21`) behaves as the length of the text.
 * When a position is given, each member of a union of texts is checked
 * against its own length, and each member of a union of positions (including
 * `undefined`) is resolved on its own. An empty search string always matches,
 * so the result is `true` for `''` even when the position is a `number`.
 * A branded position, such as `number & { __brand: 'Index' }`, gives what a
 * `number` gives, and so does a union of positions that holds one, as
 * `number | 2` is `number`.
 * T: The string to check.
 * S: The string to check against.
 * P: The position the search should end.
 * @example
 * EndsWith<'abc', '', -1> // true
 * EndsWith<'abc', 'a', -1> // false
 * EndsWith<'abc', 'b', 2.5> // true
 * EndsWith<'abc', 'c', 2.5> // false
 */
export type EndsWith<
  T extends string,
  S extends string,
  P extends number | undefined = undefined,
> = _EndsWithPositions<T, S, Math.WidenBranded<P>>

/**
 * Checks each member of a union of positions on its own. A union that holds a
 * branded number arrives here as `number`, as `number | 2` would.
 */
type _EndsWithPositions<
  T extends string,
  S extends string,
  P extends number | undefined,
> = P extends number
  ? T extends unknown
    ? _EndsWith<T, S, P>
    : never
  : _EndsWithNoPosition<T, S>

type _EndsWith<T extends string, S extends string, P extends number> = All<
  [IsStringLiteral<S>, IsNumberLiteral<P>]
> extends true
  ? _EndsWithAt<T, S, Math.NormalizePosition<P>>
  : [string] extends [S]
    ? boolean
    : [S, ''] extends ['', S]
      ? true
      : boolean

type _EndsWithAt<
  T extends string,
  S extends string,
  P extends number,
> = P extends 1e999
  ? _EndsWithNoPosition<T, S>
  : P extends 0
    ? S extends ''
      ? true
      : false
    : P extends Length<T>
      ? IsStringLiteral<T> extends true
        ? S extends Slice<T, Math.Subtract<Length<T>, Length<S>>, Length<T>>
          ? true
          : false
        : _EndsWithNoPosition<Slice<T, 0, P>, S> // Eg: EndsWith<`abc${string}xyz`, 'c', 3>
      : _EndsWithNoPosition<Slice<T, 0, P>, S> // P !== T.length, slice

/** Overload of EndsWith without P */
type _EndsWithNoPosition<T extends string, S extends string> = StartsWith<
  Reverse<T>,
  Reverse<S>
>

/**
 * A strongly-typed version of `String.prototype.endsWith`.
 * @param text the string to search.
 * @param search the string to search with.
 * @returns boolean, whether or not the text string ends with the search string.
 * @example endsWith('abc', 'c') // true
 */
export function endsWith<T extends string, S extends string>(
  text: T,
  search: S
): EndsWith<T, S>
/**
 * A strongly-typed version of `String.prototype.endsWith`.
 * @param text the string to search.
 * @param search the string to search with.
 * @param position the index the search should end at. A negative position is
 * clamped to 0, so only an empty search string matches. A non-integer position
 * is truncated toward zero, and a position past the end behaves as the length
 * of the text. A position that may be `undefined` gives the result of both
 * cases.
 * @returns boolean, whether or not the text string ends with the search string.
 * @example endsWith('abc', '', -1) // true
 * @example endsWith('abc', 'b', 2.5) // true
 */
export function endsWith<
  T extends string,
  S extends string,
  P extends number | undefined,
>(text: T, search: S, position: P): EndsWith<T, S, P>
/**
 * The non-literal fallback of `endsWith` for indirect calls, such as `call`,
 * `apply`, `bind` or a spread position that may be missing.
 * @param text the string to search.
 * @param search the string to search with.
 * @param position the index the search should end at.
 * @returns boolean, whether or not the text string ends with the search string.
 */
export function endsWith(
  text: string,
  search: string,
  position?: number
): boolean
export function endsWith(text: string, search: string, position = text.length) {
  return text.endsWith(search, position)
}

/**
 * Narrows a union of strings to the members that may end with another
 * string: the type `endsWithGuard` narrows its text to in the true branch.
 * A member for which `EndsWith` is `false` is dropped. A literal member is
 * kept whole otherwise. A non-literal member that may or may not end with it
 * is narrowed to a type that holds every string of it that can, such as
 * `` `${string}a` `` for `string` and `'a'`, when there is a narrower one, so
 * it also stays in the else branch.
 * When `P` is omitted each member is checked against its own end.
 * T: The union to filter.
 * S: The string to search for.
 * P: The position the search should end.
 * @example
 * type A = WhenEndsWith<'abc' | 'xyz', 'c'> // 'abc'
 * type B = WhenEndsWith<string, 'a'> // `${string}a`
 */
export type WhenEndsWith<
  T extends string,
  S extends string,
  P extends number | undefined = undefined,
> = T extends unknown
  ? IsStringLiteral<T> extends true
    ? EndsWith<T, S, P> extends false
      ? never
      : T
    : GuardNarrow<T, _EndsWithCases<T, S, Math.WidenBranded<P>>>
  : never

type _EndsWithCases<
  T extends string,
  S extends string,
  P extends number | undefined,
> = S extends unknown
  ? P extends unknown
    ? GuardCase<T, EndsWith<T, S, P>, _EndsWithPattern<S, P>>
    : never
  : never

type _EndsWithPattern<
  S extends string,
  P extends number | undefined,
> = P extends number
  ? IsNumberLiteral<P> extends true
    ? Math.NormalizePosition<P> extends 1e999
      ? _EndsWithEnd<S>
      : GuardContains<GuardLiteral<S>>
    : GuardContains<GuardLiteral<S>>
  : _EndsWithEnd<S>

type _EndsWithEnd<S extends string> =
  IsStringLiteral<S> extends true
    ? `${string}${S}`
    : GuardContains<GuardLiteral<S>>

type _EndsWithResidue<
  T extends string,
  S extends string,
  P extends number | undefined,
> = GuardResidueGate<
  T extends unknown
    ? IsStringLiteral<T> extends true
      ? boolean extends EndsWith<T, S, P>
        ? true
        : false
      : GuardResidue<T, _EndsWithCases<T, S, Math.WidenBranded<P>>>
    : never
>

/**
 * A type-guard version of `endsWith` in the form that returns a plain
 * `boolean`, picked when TypeScript can tell that narrowing `text` would be
 * wrong in a branch.
 * @param text the string to search.
 * @param search the string to search with.
 */
export function endsWithGuard<T extends string, S extends string>(
  text: T,
  search: S & _EndsWithResidue<T, S, undefined>
): boolean
/**
 * A type-guard version of `endsWith` in the form that returns a plain
 * `boolean`, picked when TypeScript can tell that narrowing `text` would be
 * wrong in a branch.
 * @param text the string to search.
 * @param search the string to search with.
 * @param position the index the search should end at.
 */
export function endsWithGuard<
  T extends string,
  S extends string,
  P extends number | undefined,
>(text: T, search: S & _EndsWithResidue<T, S, P>, position: P): boolean
/**
 * A type-guard version of `endsWith`. It narrows the input string to the
 * members of a string-literal union that end with the search string, and a
 * non-literal string such as `string` that may or may not pass to a type
 * that holds every string that does, such as `` `${string}a` ``, keeping it
 * in the else branch.
 * Unlike `endsWith`, it returns a plain `boolean` (a type predicate can't also
 * surface the literal `true`/`false`), trading that literal for narrowing.
 * @param text the string to search.
 * @param search the string to search with.
 * @returns whether the text ends with the search string, narrowing `text`.
 * @example
 * declare const x: 'HouseCalendar' | 'HouseFirstReading'
 * if (endsWithGuard(x, 'Calendar')) {
 *   x // 'HouseCalendar'
 * } else {
 *   x // 'HouseFirstReading'
 * }
 * @example
 * declare const s: string
 * if (endsWithGuard(s, 'a')) {
 *   s // `${string}a`
 * } else {
 *   s // string
 * }
 */
export function endsWithGuard<T extends string, S extends string>(
  text: T,
  search: S
): text is WhenEndsWith<T, S>
/**
 * A type-guard version of `endsWith`. It narrows the input string to the
 * members of a string-literal union that end with the search string, and a
 * non-literal string such as `string` that may or may not pass to a type
 * that holds every string that does, such as
 * `` `${string}a${string}` ``, keeping it in the else branch.
 * Unlike `endsWith`, it returns a plain `boolean` (a type predicate can't also
 * surface the literal `true`/`false`), trading that literal for narrowing.
 * @param text the string to search.
 * @param search the string to search with.
 * @param position the index the search should end at. A negative position is
 * clamped to 0, so only an empty search string matches. A non-integer position
 * is truncated toward zero, and a position past the end behaves as the length
 * of the text. A position that may be `undefined` narrows only when each
 * member gives the same result in both cases: no position (the end of the
 * text) and the given one.
 * @returns whether the text ends with the search string, narrowing `text`.
 * @example
 * declare const y: 'HouseCalendar' | 'SenateCalendar'
 * if (endsWithGuard(y, 'House', 5.5)) {
 *   y // 'HouseCalendar'
 * }
 */
export function endsWithGuard<
  T extends string,
  S extends string,
  P extends number | undefined,
>(text: T, search: S, position: P): text is WhenEndsWith<T, S, P>
/**
 * The non-literal fallback of `endsWithGuard` for indirect calls, such as
 * `call`, `apply`, `bind` or a spread position that may be missing. It
 * doesn't narrow.
 * @param text the string to search.
 * @param search the string to search with.
 * @param position the index the search should end at.
 * @returns whether the text ends with the search string.
 */
export function endsWithGuard(
  text: string,
  search: string,
  position?: number
): boolean
export function endsWithGuard(
  text: string,
  search: string,
  position?: number
): boolean {
  return text.endsWith(search, position)
}
