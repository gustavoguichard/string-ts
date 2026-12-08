/**
 * Returns true if input number type is a literal or a union of literals.
 * A member of a numeric enum counts as the literal of its value, and the enum
 * type itself as the union of its members, although TypeScript lets a plain
 * `number` be assigned to them. A non-literal enum member, such as
 * `A = 'abc'.length`, doesn't count.
 * A branded number, such as `number & { __brand: 'Index' }` or `1 & { __brand: 'Index' }`,
 * doesn't count either, nor does a union with one, so it gives what a plain `number` gives.
 */
type IsNumberLiteral<T extends number> = [T] extends [number]
  ? [Extract<T, object>] extends [never]
    ? [number] extends [T]
      ? `${number}` extends `${T}`
        ? false
        : true
      : true
    : false
  : false

type IsBooleanLiteral<T extends boolean> = [T] extends [boolean]
  ? [boolean] extends [T]
    ? false
    : true
  : false

/**
 * Returns true if any elements in boolean array are the literal true (not false or boolean)
 */
type Any<Arr extends boolean[]> = Arr extends [
  infer Head extends boolean,
  ...infer Rest extends boolean[],
]
  ? IsBooleanLiteral<Head> extends true
    ? Head extends true
      ? true
      : Any<Rest>
    : Any<Rest>
  : false

/**
 * Returns true if every element in boolean array is the literal true (not false or boolean)
 */
type All<Arr extends boolean[]> =
  IsBooleanLiteral<Arr[number]> extends true
    ? Arr extends [infer Head extends boolean, ...infer Rest extends boolean[]]
      ? Head extends true
        ? Any<Rest>
        : false // Found `false` in array
      : true // Empty array (or all elements have already passed test)
    : false // Array/Tuple contains `boolean` type

/**
 * Returns true if string input type is a literal
 */
type IsStringLiteral<T extends string> = [T] extends [string]
  ? [string] extends [T]
    ? false
    : Uppercase<T> extends Uppercase<Lowercase<T>>
      ? Lowercase<T> extends Lowercase<Uppercase<T>>
        ? true
        : false
      : false
  : false

type IsStringLiteralArray<Arr extends string[] | readonly string[]> =
  IsStringLiteral<Arr[number]> extends true ? true : false

export type {
  IsNumberLiteral,
  IsBooleanLiteral,
  Any,
  All,
  IsStringLiteral,
  IsStringLiteralArray,
}
