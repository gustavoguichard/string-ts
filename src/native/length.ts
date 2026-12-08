import type { IsStringLiteral } from '../internal/literals.js'
import type { Split } from './split.js'

/**
 * Gets the length of a string.
 * Literals resolve up to 998 characters; longer ones are a compile error (TS2589).
 */
export type Length<T extends string> =
  IsStringLiteral<T> extends true ? Split<T>['length'] : number
/**
 * A strongly-typed version of `String.prototype.length`.
 * @param str the string to get the length from.
 * @returns the length of the string in both type level and runtime.
 * @example length('hello world') // 11
 */
export function length<T extends string>(str: T) {
  return str.length as Length<T>
}
