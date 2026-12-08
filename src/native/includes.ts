import type {
  GuardCase,
  GuardContains,
  GuardLiteral,
  GuardNarrow,
  GuardResidue,
  GuardResidueGate,
} from '../internal/guards.js'
import type { IsNumberLiteral, IsStringLiteral } from '../internal/literals.js'
import type { Math } from '../internal/math.js'
import type { Slice } from './slice.js'

/**
 * Checks if a string includes another string, like `String.prototype.includes`.
 * Each member of a union of texts, searches or positions is checked on its own,
 * so the result is `boolean` when the members disagree.
 * A negative position is clamped to 0 and a non-integer one is truncated.
 * A branded position, such as `number & { __brand: 'Index' }`, gives what a
 * `number` gives, and so does a union of positions that holds one, as
 * `number | 2` is `number`.
 * T: The string to check.
 * S: The string to search for.
 * P: The position to start the search.
 * @example
 * type A = Includes<'abcde', 'bcd'> // true
 * type B = Includes<'abcde', 'a', 1.5> // false
 * type C = Includes<'ab', 'ab' | 'ba'> // boolean
 */
export type Includes<
  T extends string,
  S extends string,
  P extends number = 0,
> = string extends T | S
  ? boolean
  : _IncludesMembers<T, S, Math.WidenBranded<P>>

/**
 * Checks each member of a union of texts, searches and positions on its own.
 * A union of positions that holds a branded number arrives here as `number`,
 * as `number | 2` would.
 */
type _IncludesMembers<
  T extends string,
  S extends string,
  P extends number,
> = T extends unknown
  ? S extends unknown
    ? P extends unknown
      ? _Includes<T, S, P>
      : never
    : never
  : never

type _Includes<
  T extends string,
  S extends string,
  P extends number,
> = IsNumberLiteral<P> extends true
  ? Math.NormalizePosition<P> extends 0
    ? _IncludesAt<T, S>
    : Math.NormalizePosition<P> extends 1e999
      ? _IncludesAt<'', S>
      : _IncludesAt<Slice<T, Math.NormalizePosition<P>>, S>
  : S extends ''
    ? true
    : _IncludesAt<T, S> extends false
      ? false
      : boolean

type _IncludesAt<
  T extends string,
  S extends string,
> = IsStringLiteral<S> extends true
  ? _IncludesLiteral<T, S>
  : _IncludesSegments<T, S>

type _IncludesLiteral<
  T extends string,
  S extends string,
> = T extends `${string}${S}${string}`
  ? true
  : IsStringLiteral<T> extends true
    ? false
    : T extends Uppercase<T>
      ? S extends Uppercase<S>
        ? boolean
        : false
      : T extends Lowercase<T>
        ? S extends Lowercase<S>
          ? boolean
          : false
        : boolean

type _IncludesSegments<
  T extends string,
  S extends string,
  _segment extends string = '',
> = S extends `${infer head}${infer rest}`
  ? IsStringLiteral<head> extends true
    ? _IncludesSegments<T, rest, `${_segment}${head}`>
    : _IncludesLiteral<T, _segment> extends false
      ? false
      : _IncludesSegments<T, rest>
  : _IncludesLiteral<T, _segment> extends false
    ? false
    : boolean

/**
 * A strongly-typed version of `String.prototype.includes`.
 * @param text the string to search
 * @param search the string to search with
 * @returns boolean, whether or not the text contains the search string.
 * @example
 * includes('abcde', 'bcd') // true
 */
export function includes<T extends string, S extends string>(
  text: T,
  search: S
): Includes<T, S>
/**
 * A strongly-typed version of `String.prototype.includes`.
 * @param text the string to search
 * @param search the string to search with
 * @param position the index to start search at. A negative position is clamped to 0 and a non-integer one is truncated, as in the native method. A position that may be `undefined` gives the result of both cases.
 * @returns boolean, whether or not the text contains the search string.
 * @example
 * includes('abcde', 'bcd', 1.5) // true
 * includes('abcde', 'a', 1.5) // false
 */
export function includes<
  T extends string,
  S extends string,
  P extends number | undefined,
>(text: T, search: S, position: P): Includes<T, S, P extends number ? P : 0>
/**
 * The fallback of `includes` for indirect calls, such as `call`, `apply` or a
 * spread position, where the literal arguments are not known.
 * @param text the string to search
 * @param search the string to search with
 * @param position the index to start search at
 * @returns boolean, whether or not the text contains the search string.
 */
export function includes(
  text: string,
  search: string,
  position?: number
): boolean
export function includes(text: string, search: string, position = 0) {
  return text.includes(search, position)
}

/**
 * Narrows a union of strings to the members that may include another string:
 * the type `includesGuard` narrows its text to in the true branch. A member
 * for which `Includes` is `false` is dropped. A literal member is kept whole
 * otherwise. A non-literal member that may or may not include it is narrowed
 * to a type that holds every string of it that can, such as
 * `` `${string}a${string}` `` for `string` and `'a'`, when there is a
 * narrower one, so it also stays in the else branch.
 * T: The union to filter.
 * S: The string to search for.
 * P: The position to start the search.
 * @example
 * type A = WhenIncludes<'abcde' | 'xyz', 'bcd'> // 'abcde'
 * type B = WhenIncludes<string, 'a'> // `${string}a${string}`
 */
export type WhenIncludes<
  T extends string,
  S extends string,
  P extends number = 0,
> = T extends unknown
  ? IsStringLiteral<T> extends true
    ? Includes<T, S, P> extends false
      ? never
      : T
    : GuardNarrow<T, _IncludesCases<T, S, Math.WidenBranded<P>>>
  : never

type _IncludesCases<
  T extends string,
  S extends string,
  P extends number,
> = S extends unknown
  ? P extends unknown
    ? GuardCase<
        T,
        S extends '' ? true : Includes<T, S, P>,
        GuardContains<GuardLiteral<S>>
      >
    : never
  : never

type _IncludesResidue<
  T extends string,
  S extends string,
  P extends number,
> = GuardResidueGate<
  T extends unknown
    ? GuardResidue<T, _IncludesCases<T, S, Math.WidenBranded<P>>>
    : never
>

/**
 * A type-guard version of `includes` in the form that returns a plain
 * `boolean`, picked when TypeScript can tell that narrowing `text` would be
 * wrong in a branch.
 * @param text the string to search
 * @param search the string to search with
 */
export function includesGuard<T extends string, S extends string>(
  text: T,
  search: S & _IncludesResidue<T, S, 0>
): boolean
/**
 * A type-guard version of `includes` in the form that returns a plain
 * `boolean`, picked when TypeScript can tell that narrowing `text` would be
 * wrong in a branch.
 * @param text the string to search
 * @param search the string to search with
 * @param position the index to start search at
 */
export function includesGuard<
  T extends string,
  S extends string,
  P extends number | undefined,
>(
  text: T,
  search: S & _IncludesResidue<T, S, P extends number ? P : 0>,
  position: P
): boolean
/**
 * A type-guard version of `includes`. It narrows the input string to the
 * members of a string-literal union that include the search string, and a
 * non-literal string such as `string` that may or may not pass to a type
 * that holds every string that does, such as
 * `` `${string}a${string}` ``, keeping it in the else branch.
 * Unlike `includes`, it returns a plain `boolean` (a type predicate can't also
 * surface the literal `true`/`false`), trading that literal for narrowing.
 * @param text the string to search
 * @param search the string to search with
 * @returns whether the text contains the search string, narrowing `text`.
 * @example
 * declare const x: 'HouseCalendar' | 'SenateCalendar' | 'HouseFirstReading'
 * if (includesGuard(x, 'Calendar')) {
 *   x // 'HouseCalendar' | 'SenateCalendar'
 * } else {
 *   x // 'HouseFirstReading'
 * }
 * @example
 * declare const s: string
 * if (includesGuard(s, 'a')) {
 *   s // `${string}a${string}`
 * } else {
 *   s // string
 * }
 */
export function includesGuard<T extends string, S extends string>(
  text: T,
  search: S
): text is WhenIncludes<T, S>
/**
 * A type-guard version of `includes`. It narrows the input string to the
 * members of a string-literal union that include the search string, and a
 * non-literal string such as `string` that may or may not pass to a type
 * that holds every string that does, such as
 * `` `${string}a${string}` ``, keeping it in the else branch.
 * Unlike `includes`, it returns a plain `boolean` (a type predicate can't also
 * surface the literal `true`/`false`), trading that literal for narrowing.
 * @param text the string to search
 * @param search the string to search with
 * @param position the index to start search at. A negative position is clamped to 0 and a non-integer one is truncated, as in the native method. A position that may be `undefined` narrows only when each member gives the same result in both cases: no position (0) and the given one.
 * @returns whether the text contains the search string, narrowing `text`.
 * @example
 * declare const x: 'HouseCalendar' | 'SenateCalendar' | 'HouseFirstReading'
 * if (includesGuard(x, 'Calendar', 6)) {
 *   x // 'SenateCalendar'
 * }
 */
export function includesGuard<
  T extends string,
  S extends string,
  P extends number | undefined,
>(
  text: T,
  search: S,
  position: P
): text is WhenIncludes<T, S, P extends number ? P : 0>
/**
 * The fallback of `includesGuard` for indirect calls, such as `call`, `apply`
 * or a spread position, where the literal arguments are not known. It does not
 * narrow `text`.
 * @param text the string to search
 * @param search the string to search with
 * @param position the index to start search at
 * @returns whether the text contains the search string.
 */
export function includesGuard(
  text: string,
  search: string,
  position?: number
): boolean
export function includesGuard(
  text: string,
  search: string,
  position = 0
): boolean {
  return text.includes(search, position)
}
