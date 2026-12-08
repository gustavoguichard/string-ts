/**
 * Returns true if input number type is a literal
 */
type IsNumberLiteral<T extends number> = [T] extends [number]
  ? [number] extends [T]
    ? false
    : true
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
 * Returns true if string input type is a literal or a union of literals.
 * Returns false for `string`, for `Uppercase<string>` and the other string
 * mappings, for templates with a `${string}`, `${number}` or `${bigint}` hole,
 * for templates with an `${any}` hole (e.g. `` `a${any}` ``), for branded
 * strings and branded literals (e.g. `string & { __brand: 'id' }` or
 * `'a' & { __brand: 'id' }`), and for any union that mixes one of those with
 * literals.
 */
type IsStringLiteral<T extends string> = [T] extends [string]
  ? [string] extends [T]
    ? false
    : Uppercase<T> extends Uppercase<Lowercase<T>>
      ? Lowercase<T> extends Lowercase<Uppercase<T>>
        ? [_IsLiteralMember<T>] extends [true]
          ? true
          : false
        : false
      : false
  : false

/**
 * Checks each member of a string union on its own: true for a member that
 * becomes a required property as the key of a mapped type (a string literal),
 * false for a member that becomes an index signature instead (a template with
 * an `${any}` hole, or a branded string) or no property at all (a branded
 * literal). The checks before it in `IsStringLiteral` already reject branded
 * strings and branded literals on TypeScript 5.1 and later; this one rejects
 * them on 5.0 too.
 *
 * An empty object is assignable to the mapped type only when the mapped type
 * has no required property. The property is typed `never` so that the members
 * every object inherits from `Object`, such as `constructor` or `toString`,
 * cannot stand in for it.
 */
type _IsLiteralMember<T extends string> = T extends unknown
  ? Record<never, never> extends { [key in T]: never }
    ? false
    : true
  : never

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
