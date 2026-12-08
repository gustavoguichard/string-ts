import type { IsStringLiteral } from './literals.js'

/**
 * What a type guard knows about one member of the text for one search and
 * one position: the result of the check, the strings of the member that can
 * pass it (the member when it always passes, `never` when it never does and
 * `Pattern` when it may) and whether that result is undecided.
 * T: The member of the text.
 * R: The result of the check.
 * Pattern: A template that every string passing the check matches.
 */
type GuardCase<T extends string, R extends boolean, Pattern extends string> = [
  R,
  [R] extends [true] ? T : [R] extends [false] ? never : Pattern,
  boolean extends R ? true : false,
]

/**
 * Narrows a non-literal member of the text for the true branch of a type
 * guard, from its cases over every search and position: the member when it
 * always passes, `never` when it never does, and otherwise the strings of it
 * that can pass, such as `` `a${string}` `` for `string`, when that is a
 * narrower type. The member then also stays whole in the else branch.
 * T: The member of the text.
 * C: The union of its cases.
 */
type GuardNarrow<T extends string, C extends [boolean, string, boolean]> = [
  C[0],
] extends [true]
  ? T
  : [C[0]] extends [false]
    ? never
    : [T] extends [C[1]]
      ? T
      : _GuardNarrowTo<T, C[1]>

type _GuardNarrowTo<T extends string, Pass extends string> = Pass extends T
  ? Pass
  : T & Pass

/**
 * Whether one member of the text keeps a type guard from narrowing soundly,
 * because it would be missing from one of the branches. That is a member
 * that may pass or fail and is either a literal whose result is undecided
 * for some search and position (such as a `string` search or a `number`
 * position), or a non-literal member with no narrower type that holds every
 * string of it that can pass.
 * T: The member of the text.
 * C: The union of its cases.
 */
type GuardResidue<T extends string, C extends [boolean, string, boolean]> = [
  C[0],
] extends [true]
  ? false
  : [C[0]] extends [false]
    ? false
    : IsStringLiteral<T> extends true
      ? true extends C[2]
        ? true
        : false
      : [T] extends [C[1]]
        ? true
        : false

/**
 * `unknown` when a member of the text keeps a type guard from narrowing
 * soundly, `never` otherwise. It picks the overload of a type guard that
 * doesn't narrow.
 */
type GuardResidueGate<Residue extends boolean> = true extends Residue
  ? unknown
  : never

/**
 * The literal part of a search string: the search itself when it is a
 * literal, otherwise the literal characters before its first non-literal
 * part.
 */
type GuardLiteral<S extends string> =
  IsStringLiteral<S> extends true ? S : _GuardHead<S>

type _GuardHead<
  S extends string,
  _head extends string = '',
> = S extends `${infer head}${infer rest}`
  ? IsStringLiteral<head> extends true
    ? _GuardHead<rest, `${_head}${head}`>
    : _head
  : _head

/**
 * The strings that contain a literal search string.
 */
type GuardContains<S extends string> = S extends ''
  ? string
  : `${string}${S}${string}`

export type {
  GuardCase,
  GuardContains,
  GuardLiteral,
  GuardNarrow,
  GuardResidue,
  GuardResidueGate,
}
