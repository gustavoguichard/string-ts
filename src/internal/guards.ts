import type { IsStringLiteral } from './literals.js'

namespace Guard {
  export type Pattern<
    S extends string,
    At extends 'start' | 'end' | 'any',
  > = IsStringLiteral<S> extends true
    ? '' extends S
      ? string
      : At extends 'start'
        ? `${S}${string}`
        : At extends 'end'
          ? `${string}${S}`
          : `${string}${S}${string}`
    : string

  export type Narrow<T extends string, R extends boolean, P extends string> = [
    R,
  ] extends [true]
    ? T
    : [R] extends [false]
      ? never
      : IsStringLiteral<T> extends true
        ? T
        : P extends T
          ? P
          : T & P

  export type Undecided<
    T extends string,
    R extends boolean,
    P extends string,
  > = boolean extends R ? ([T] extends [Narrow<T, R, P>] ? true : false) : false

  export type Decided<U extends boolean> = true extends U ? never : unknown
}

export type { Guard }
