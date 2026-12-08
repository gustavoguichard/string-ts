import type { Length } from '../native/length.js'
import type { TupleOf } from './internals.js'
import type { IsNumberLiteral } from './literals.js'

namespace Math {
  export type Subtract<A extends number, B extends number> = number extends
    | A
    | B
    ? number
    : TupleOf<A> extends [...infer U, ...TupleOf<B>]
      ? U['length']
      : 0

  /**
   * Whether a number is negative: `true` or `false` for a literal, `boolean` for a non-literal `number`.
   * A member of a numeric enum is checked by its value, and a non-literal enum member gives `boolean`.
   * A branded number isn't handled: callers pass an index that went through NormalizeIndex, which
   * turns it into `number`, or a length that IsNumberLiteral already found to be a literal.
   * IsNegative<-1> is true, IsNegative<0> is false.
   * T: The number to check.
   */
  export type IsNegative<T extends number> = number extends T
    ? IsNumberLiteral<T> extends true
      ? `${T}` extends `-${number}`
        ? true
        : false
      : boolean
    : `${T}` extends `-${number}`
      ? true
      : false

  export type Abs<T extends number> = `${T}` extends `-${infer U extends
    number}`
    ? U
    : T

  /**
   * Converts a number used as a string index or position to the whole number the runtime uses,
   * as `String.prototype.slice`, `charAt`, `startsWith`, `includes` and `endsWith` do.
   * A negative number stays negative; for a search position, which is clamped to 0, see NormalizePosition.
   * Fractions are truncated toward zero, and a magnitude of 1e21 or more, which TypeScript prints in
   * exponent form, becomes `Infinity` or `-Infinity` (the types `1e999` and `-1e999`):
   * past the end of any string in either direction.
   * Each member of a union is converted on its own; a non-literal `number`, or a branded one such as
   * `number & { __brand: 'Index' }` or `number & { __brand?: 'Index' }`, becomes `number`.
   * A member of a numeric enum is converted from its value, so with `enum E { Zero, One }`,
   * NormalizeIndex<E.One> is 1 and NormalizeIndex<E> is 0 | 1; a non-literal enum member,
   * such as `A = 'abc'.length`, becomes `number`.
   * NormalizeIndex<1.5> is 1, NormalizeIndex<-1.5> is -1, NormalizeIndex<-0.5> and NormalizeIndex<1e-7> are 0,
   * NormalizeIndex<5000> is 5000, NormalizeIndex<1e21> is Infinity.
   * N: The number to convert.
   */
  export type NormalizeIndex<N extends number> = N extends unknown
    ? N extends object
      ? number
      : number extends N
        ? _NormalizeEnumMember<N>
        : `${N}` extends `${string}e-${string}`
          ? 0
          : `${N}` extends `-${string}e+${string}`
            ? -1e999
            : `${N}` extends `${string}e+${string}`
              ? 1e999
              : `${N}` extends `-0.${string}`
                ? 0
                : `${N}` extends `${infer whole extends number}.${string}`
                  ? whole
                  : N
    : never

  type _NormalizeEnumMember<N extends number> = `${number}` extends `${N}`
    ? number
    : `${N}` extends `${infer value extends number}`
      ? NormalizeIndex<value>
      : `${N}` extends 'Infinity'
        ? 1e999
        : `${N}` extends '-Infinity'
          ? -1e999
          : number

  /**
   * Converts a number used as a search position to the whole number the runtime uses,
   * as `String.prototype.startsWith`, `includes` and `endsWith` do: like NormalizeIndex,
   * but a negative position of any size, `-Infinity` included, is clamped to 0.
   * Each member of a union is converted on its own; a numeric enum member is converted from its value,
   * and a non-literal or branded number becomes `number`.
   * NormalizePosition<1.5> is 1, NormalizePosition<-5000> and NormalizePosition<-1e999> are 0,
   * NormalizePosition<5000> is 5000, NormalizePosition<1e21> is Infinity.
   * N: The position to convert.
   */
  export type NormalizePosition<N extends number> = _ClampNegative<
    NormalizeIndex<N>
  >

  type _ClampNegative<N extends number> = N extends unknown
    ? `${N}` extends `-${string}`
      ? 0
      : N
    : never

  /**
   * Turns a union of positions that holds a branded number, such as `number & { __brand: 'Index' }`,
   * into `number`, as TypeScript turns `number | 2` into `number`; `undefined` is kept. A union
   * without a branded member, enum members included, is returned as it is.
   * Types that resolve each member of a union of positions on its own use it first, so the other
   * members of a union with a branded number aren't computed as literals.
   * WidenBranded<Index | 2> is number, WidenBranded<Index | undefined> is number | undefined,
   * WidenBranded<1 | 2> is 1 | 2.
   * N: The union of positions.
   */
  export type WidenBranded<N extends number | undefined> = [
    Extract<N, object>,
  ] extends [never]
    ? N
    : number | Exclude<N, number>

  /**
   * Resolves a whole-number index of the string T to a position counted from its start.
   * A non-negative index is kept; a negative index of any size, `-Infinity` included,
   * counts back from the end and is clamped at 0.
   * GetPositiveIndex<'abc', -1> is 2, GetPositiveIndex<'abc', -1000> is 0.
   * T: The string.
   * I: The index, already a whole number (see NormalizeIndex).
   */
  export type GetPositiveIndex<
    T extends string,
    I extends number,
  > = IsNegative<I> extends false
    ? [I] extends [-1e999]
      ? _CountFromEnd<Length<T>, I>
      : I
    : _CountFromEnd<Length<T>, Abs<I>>

  type _CountFromEnd<L extends number, I extends number> = number extends L | I
    ? number
    : _DropUpTo<TupleOf<L>, I> extends infer position extends number
      ? position
      : never

  type _DropUpTo<
    items extends unknown[],
    count extends number,
    _dropped extends unknown[] = [],
  > = _dropped['length'] extends count
    ? items['length']
    : items extends [unknown, ...infer rest]
      ? _DropUpTo<rest, count, [..._dropped, unknown]>
      : 0
}

export type { Math }
