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
 * Narrows a union of strings to the members that may start with another
 * string: the type `startsWithGuard` narrows its text to in the true branch.
 * A member for which `StartsWith` is `false` is dropped. A literal member is
 * kept whole otherwise. A non-literal member that may or may not start with
 * it is narrowed to the strings of it that can, such as `` `a${string}` ``
 * for `string` and `'a'`, when that is a narrower type, so it also stays
 * whole in the else branch.
 * T: The union to filter.
 * S: The string to search for.
 * P: The position to start the search.
 * @example
 * type A = WhenStartsWith<'abc' | 'xyz', 'a'> // 'abc'
 * type B = WhenStartsWith<string, 'a'> // `a${string}`
 * type C = WhenStartsWith<string, 'a', 1> // `${string}a${string}`
 */
export type WhenStartsWith<
  T extends string,
  S extends string,
  P extends number = 0,
> = T extends unknown
  ? IsStringLiteral<T> extends true
    ? StartsWith<T, S, P> extends false
      ? never
      : T
    : GuardNarrow<T, _StartsWithCases<T, S, P>>
  : never

type _StartsWithCases<
  T extends string,
  S extends string,
  P extends number,
> = S extends unknown
  ? P extends unknown
    ? GuardCase<
        T,
        S extends '' ? true : StartsWith<T, S, P>,
        _StartsWithPattern<S, P>
      >
    : never
  : never

type _StartsWithPattern<
  S extends string,
  P extends number,
> = IsNumberLiteral<P> extends true
  ? `${P}` extends '0' | `-${string}` | `0.${string}` | `${string}e-${string}`
    ? `${GuardLiteral<S>}${string}`
    : GuardContains<GuardLiteral<S>>
  : GuardContains<GuardLiteral<S>>

type _StartsWithResidue<
  T extends string,
  S extends string,
  P extends number,
> = GuardResidueGate<
  T extends unknown ? GuardResidue<T, _StartsWithCases<T, S, P>> : never
>

/**
 * The form of `startsWithGuard` that doesn't narrow `text`. TypeScript picks
 * it when a member of the text may or may not start with the search and no
 * type would hold it in both branches, such as with a `string` search.
 * @param text the string to search.
 * @param search the string to search with.
 * @returns whether the text starts with the search string.
 */
export function startsWithGuard<T extends string, S extends string>(
  text: T,
  search: S & _StartsWithResidue<T, S, 0>
): boolean
/**
 * The form of `startsWithGuard` that doesn't narrow `text`. TypeScript picks
 * it when a member of the text may or may not start with the search and no
 * type would hold it in both branches, such as a literal text with a `number`
 * position.
 * @param text the string to search.
 * @param search the string to search with.
 * @param position the index to start search at.
 * @returns whether the text starts with the search string.
 */
export function startsWithGuard<
  T extends string,
  S extends string,
  P extends number | undefined,
>(
  text: T,
  search: S & _StartsWithResidue<T, S, P extends number ? P : 0>,
  position: P
): boolean
/**
 * A type-guard version of `startsWith`. It narrows the input string to the
 * members of a string-literal union that start with the search string, and a
 * non-literal string such as `string` to the strings that do, such as
 * `` `a${string}` ``, keeping it whole in the else branch.
 * Unlike `startsWith`, it returns a plain `boolean` (a type predicate can't also
 * surface the literal `true`/`false`), trading that literal for narrowing.
 * @param text the string to search.
 * @param search the string to search with.
 * @returns whether the text starts with the search string, narrowing `text`.
 * @example
 * declare const x: 'HouseCalendar' | 'SenateCalendar'
 * if (startsWithGuard(x, 'House')) {
 *   x // 'HouseCalendar'
 * } else {
 *   x // 'SenateCalendar'
 * }
 * @example
 * declare const s: string
 * if (startsWithGuard(s, 'a')) {
 *   s // `a${string}`
 * } else {
 *   s // string
 * }
 */
export function startsWithGuard<T extends string, S extends string>(
  text: T,
  search: S
): text is WhenStartsWith<T, S>
/**
 * A type-guard version of `startsWith`. It narrows the input string to the
 * members of a string-literal union that start with the search string, and a
 * non-literal string such as `string` to the strings that contain it, such as
 * `` `${string}a${string}` ``, keeping it whole in the else branch.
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
