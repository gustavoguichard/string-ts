<p align="center">
  <img alt="StringTs Banner" src="./docs/string-ts-banner.png" width="800" />
</p>

[![NPM](https://img.shields.io/npm/v/string-ts)](https://www.npmjs.org/package/string-ts)
![Library size](https://img.shields.io/bundlephobia/minzip/string-ts)
[![Code Coverage](https://img.shields.io/codecov/c/github/gustavoguichard/string-ts)](https://app.codecov.io/gh/gustavoguichard/string-ts)
[![All Contributors](https://img.shields.io/github/contributors/gustavoguichard/string-ts)](#-contributors)

## Strongly-typed string functions for all!

![A demonstration of string-ts](https://github.com/gustavoguichard/string-ts/assets/566971/0aa5603f-871d-4eb7-8ace-6a73466cec4d)

## 😬 The problem

When you are working with literal strings, the string manipulation functions only work at the runtime level and the types don't follow those transformations.
You end up losing type information and possibly having to cast the result.

```ts
const str = 'hello-world'
const result = str.replace('-', ' ') // you should use: as 'hello world'
//    ^? string
```

## 🤓 The solution

This library aims to solve this problem by providing a set of common functions that work with literal strings at both type and runtime level.

```ts
import { replace } from 'string-ts'

const str = 'hello-world'
const result = replace(str, '-', ' ')
//    ^ 'hello world'
```

## 🔍 Why this matters

TypeScript yields the best static analysis when types are highly specific.
Literals are more specific than type `string`.
This library preserves literals (and unions of literals) after transformations, unlike most existing utility libraries (and built-in string methods.)

[I still don't get the purpose of this library 🤔](#%EF%B8%8F-interview)

### In-depth example

In the below example, I want to get a strongly-typed, camel-case version of `process.env`.
One flow results in a loose type, and the other results in a more precise type.
This example should illustrate the highly-specific and flexible nature of `string-ts`.

```ts
import { deepCamelKeys } from 'string-ts'
import { camelCase, mapKeys } from 'lodash-es'
import z from 'zod'

const EnvSchema = z.object({
  NODE_ENV: z.string(),
})

function getEnvLoose() {
  const rawEnv = EnvSchema.parse(process.env)
  const env = mapKeys(rawEnv, (_v, k) => camelCase(k))
  //    ^? Dictionary<string>

  // `Dictionary<string>` is too loose
  // TypeScript is okay with this, 'abc' is expected to be of type `string`
  // This will have unexpected behavior at runtime
  console.log(env.abc)
}

function getEnvPrecise() {
  const rawEnv = EnvSchema.parse(process.env)
  const env = deepCamelKeys(rawEnv)
  //    ^? { nodeEnv: string }

  // Error: Property 'abc' does not exist on type '{ nodeEnv: string; }'
  // Our type is more specific, so TypeScript catches this error.
  // This mistake will be caught at compile time
  console.log(env.abc)
}

function main() {
  getEnvLoose()
  getEnvPrecise()
}

main()
```

## 📦 Installation

```bash
npm install string-ts
```

## 🌳 Tree shaking

`string-ts` has been designed with tree shaking in mind.
We have tested it with build tools like Webpack, Vite, Rollup, etc.

## 👌 Supported TypeScript versions

`string-ts` currently only works on TypeScript v5+.

The types are written and tested with `strict` on. They give the same results with `strictNullChecks` off, except where `null` or `undefined` is involved, since neither has a type of its own in that mode. A position or index passed as an explicit `undefined` gives the wide type (`boolean` for `includes`, `startsWith` and `endsWith`, `string` for `slice`) instead of the result for an omitted one, one typed `2 | undefined` is read as `2`, and `null` written as a type argument is read as an omitted one.

See also: [Known limitations](#known-limitations).

## 🪄 Native String Method Overrides

Extracting functions from `string-ts` is the recommended usage, but if you'd like to apply strongly-typed versions of native string methods project-wide, you can do so with a single import.

Inspired by [ts-reset](https://github.com/total-typescript/ts-reset), this import overrides the native `String.prototype` type declarations, giving you strong typing for supported methods like `charAt`, `startsWith`, `endsWith`, `replace`, `split`, and more.

```ts
import 'string-ts/native'

const str = 'hello-world' as const

str.replace('-', '_')
//  ^? 'hello_world'

str.charAt(6)
//  ^? 'w'

str.startsWith('hello')
//  ^? true

str.startsWith('world', 6)
//  ^? true

str.split('-')
//  ^? ['hello', 'world']
```

The `position` argument of `startsWith`, `endsWith` and `includes` follows the same rule as the functions: it gives an exact result when it is omitted or a whole-number literal under 1000, and `boolean` otherwise (`true` for an empty search).

```ts
declare const position: number

str.startsWith('world', position)
//  ^? boolean
```

This has minimal impact on type-checker performance. In our tests, TSC went from 17.21s to 17.41s.

_Note: Only methods already supported by the library are typed. The `length` property cannot be strongly-typed as it's a read-only property, not a method._

---

# 📖 API

- [Runtime counterparts of native type utilities](#runtime-counterparts-of-native-type-utilities)
  - [capitalize](#capitalize)
  - [uncapitalize](#uncapitalize)
- [Strongly-typed alternatives to native runtime utilities](#strongly-typed-alternatives-to-native-runtime-utilities)
  - [charAt](#charat)
  - [concat](#concat)
  - [endsWith](#endsWith)
  - [includes](#includes)
  - [join](#join)
  - [length](#length)
  - [padEnd](#padend)
  - [padStart](#padstart)
  - [repeat](#repeat)
  - [replace](#replace)
  - [replaceAll](#replaceall)
  - [slice](#slice)
  - [split](#split)
  - [startsWith](#startsWith)
  - [toLowerCase](#tolowercase)
  - [toUpperCase](#touppercase)
  - [trim](#trim)
  - [trimEnd](#trimend)
  - [trimStart](#trimstart)
- [Type guards](#type-guards)
  - [includesGuard](#includesguard)
  - [startsWithGuard](#startswithguard)
  - [endsWithGuard](#endswithguard)
- [Strongly-typed alternatives to common loosely-typed functions](#strongly-typed-alternatives-to-common-loosely-typed-functions)
  - [camelCase](#camelcase)
  - [constantCase](#constantcase)
  - [delimiterCase](#delimitercase)
  - [kebabCase](#kebabcase)
  - [pascalCase](#pascalcase)
  - [reverse](#reverse)
  - [snakeCase](#snakecase)
  - [titleCase](#titlecase)
  - [truncate](#truncate)
  - [words](#words)
- [Strongly-typed shallow transformation of objects](#strongly-typed-shallow-transformation-of-objects)
  - [camelKeys](#camelkeys)
  - [constantKeys](#constantkeys)
  - [delimiterKeys](#delimiterkeys)
  - [kebabKeys](#kebabkeys)
  - [pascalKeys](#pascalkeys)
  - [replaceKeys](#replacekeys)
  - [snakeKeys](#snakekeys)
- [Strongly-typed deep transformation of objects](#strongly-typed-deep-transformation-of-objects)
  - [deepCamelKeys](#deepcamelkeys)
  - [deepConstantKeys](#deepconstantkeys)
  - [deepDelimiterKeys](#deepdelimiterkeys)
  - [deepKebabKeys](#deepkebabkeys)
  - [deepPascalKeys](#deeppascalkeys)
  - [deepSnakeKeys](#deepsnakekeys)
- [Type Utilities](#type-utilities)
  - [Native TS type utilities](#native-ts-type-utilities)
  - [General Type utilities from this library](#general-type-utilities-from-this-library)
  - [Casing type utilities](#casing-type-utilities)
  - [Other exported type utilities](#other-exported-type-utilities)
- [Runtime-only utilities](#runtime-only-utilities)
  - [deepTransformKeys](#deeptransformkeys)

---

## Runtime counterparts of native type utilities

### capitalize

Capitalizes the first letter of a string. This is a runtime counterpart of `Capitalize<T>` from `src/types.d.ts`.

```ts
import { capitalize } from 'string-ts'

const str = 'hello world'
const result = capitalize(str)
//    ^ 'Hello world'
```

### uncapitalize

Uncapitalizes the first letter of a string. This is a runtime counterpart of `Uncapitalize<T>` from `src/types.d.ts`.

```ts
import { uncapitalize } from 'string-ts'

const str = 'Hello world'
const result = uncapitalize(str)
//    ^ 'hello world'
```

## Strongly-typed alternatives to native runtime utilities

### charAt

This function is a strongly-typed counterpart of `String.prototype.charAt`.

```ts
import { charAt } from 'string-ts'

const str = 'hello world'
const result = charAt(str, 6)
//    ^ 'w'
const outOfRange = charAt(str, 11)
//    ^ ''
const negative = charAt(str, -1)
//    ^ ''
const fractional = charAt(str, 6.5)
//    ^ string
```

Like the native method, an index that is negative or at/after the string's length gives an empty string. An index that isn't a whole-number literal from -999 to 999, such as a `number`, `6.5` or `1000`, gives `string`.

_Note: see [Positions and indices](#positions-and-indices) in Known limitations._

### concat

This function is a strongly-typed counterpart of `String.prototype.concat`.

```ts
import { concat } from 'string-ts'

const result = concat('a', 'bc', 'def')
//    ^ 'abcdef'
```

### endsWith

This function is a strongly-typed counterpart of `String.prototype.endsWith`.

```ts
import { endsWith } from 'string-ts'

const result = endsWith('abc', 'c')
//    ^ true
const atPosition = endsWith('abc', 'b', 2)
//    ^ true
const emptySearch = endsWith('abc', '', -1)
//    ^ true

declare const position: number
const anyPosition = endsWith('abc', 'b', position)
//    ^ boolean
```

The result is exact for literal strings, or unions of them checked member by member, when the position is omitted or a whole-number literal under 1000. Any other position, such as a `number`, `1.5` or `1000`, gives `boolean` (`true` for an empty search). A negative position is clamped to 0, like the native method, so only an empty search string matches.

_Note: see [Positions and indices](#positions-and-indices) in Known limitations._

_See [`endsWithGuard`](#endswithguard) for a [type-guard](#type-guards) counterpart that narrows the input string instead of returning a boolean._

### includes

This function is a strongly-typed counterpart of `String.prototype.includes`.

```ts
import { includes } from 'string-ts'

const result = includes('abcde', 'bcd')
//    ^ true
const fromPosition = includes('abcde', 'a', 1)
//    ^ false

declare const position: number
const anyPosition = includes('abcde', 'a', position)
//    ^ boolean
```

The result is exact for literal strings, or unions of them checked member by member, when the position is omitted or a whole-number literal under 1000 (a negative one counts as 0). Any other position, such as a `number`, `1.5` or `1000`, gives `boolean` (`true` for an empty search).

_Note: see [Positions and indices](#positions-and-indices) in Known limitations._

_See [`includesGuard`](#includesguard) for a [type-guard](#type-guards) counterpart that narrows the input string instead of returning a boolean._

### join

This function is a strongly-typed counterpart of `Array.prototype.join`.

```ts
import { join } from 'string-ts'

const str = ['hello', 'world']
const result = join(str, ' ')
//    ^ 'hello world'
```

### length

This function is a strongly-typed counterpart of `String.prototype.length`.

```ts
import { length } from 'string-ts'

const str = 'hello'
const result = length(str)
//    ^ 5
```

### padEnd

This function is a strongly-typed counterpart of `String.prototype.padEnd`.

```ts
import { padEnd } from 'string-ts'

const str = 'hello'
const result = padEnd(str, 10, '=')
//    ^ 'hello====='
```

### padStart

This function is a strongly-typed counterpart of `String.prototype.padStart`.

```ts
import { padStart } from 'string-ts'

const str = 'hello'
const result = padStart(str, 10, '=')
//    ^ '=====hello'
```

### repeat

This function is a strongly-typed counterpart of `String.prototype.repeat`.

_Note: for counts above 45 the return type falls back to `string` to avoid TypeScript's type-instantiation depth limit. See [Known limitations](#known-limitations)._

```ts
import { repeat } from 'string-ts'

const str = 'abc'
const result = repeat(str, 3)
//    ^ 'abcabcabc'
```

### replace

This function is a strongly-typed counterpart of `String.prototype.replace`.

_Warning: this is a partial implementation, as we don't fully support Regex. Using a RegExp lookup will result in a loose typing._

```ts
import { replace } from 'string-ts'

const str = 'hello-world-'
const result = replace(str, '-', ' ')
//    ^ 'hello world-'
const looselyTypedResult = replace(str, /-/, ' ')
//    ^ string
const withPattern = replace(str, '-', '[$&]')
//    ^ string
const withEmptyLookup = replace(str, '', '>')
//    ^ string
```

A replacement with a `$$`, `$&`, `` $` `` or `$'` pattern works as in the native method, and so does an empty lookup, but the type is then `string`. Any other `$`, such as a lone `$` or `$1`, is plain text for a string lookup and keeps the exact type.

_Note: see [Replacement patterns and empty lookups](#replacement-patterns-and-empty-lookups) in Known limitations._

### replaceAll

This function is a strongly-typed counterpart of `String.prototype.replaceAll`.
It also has a polyfill for runtimes older than ES2021, where a string lookup is still matched literally, just like the native method: `replaceAll('a.b.c', '.', '-')` returns `'a-b-c'`.
As in the native method, a RegExp lookup needs the `g` flag: `replaceAll('a-b', /-/, '+')` throws a `TypeError`, in the polyfill too.

_Warning: this is a partial implementation, as we don't fully support Regex. Using a RegExp lookup will result in a loose typing._

```ts
import { replaceAll } from 'string-ts'

const str = 'hello-world-'
const result = replaceAll(str, '-', ' ')
//    ^ 'hello world '
const looselyTypedResult = replaceAll(str, /-/g, ' ')
//    ^ string
const withPattern = replaceAll(str, '-', '[$&]')
//    ^ string
const withEmptyLookup = replaceAll('abc', '', '-')
//    ^ string
```

A replacement with a `$$`, `$&`, `` $` `` or `$'` pattern works as in the native method, and so does an empty lookup, but the type is then `string`. Any other `$`, such as a lone `$` or `$1`, is plain text for a string lookup and keeps the exact type.

_Note: see [Replacement patterns and empty lookups](#replacement-patterns-and-empty-lookups) in Known limitations._

_Note: the type resolves up to 998 matches in a single sentence; past that, widen the sentence to `string` to avoid a compile error. See [Known limitations](#known-limitations)._

### slice

This function is a strongly-typed counterpart of `String.prototype.slice`.

```ts
import { slice } from 'string-ts'

const str = 'hello-world'
const result = slice(str, 6)
//    ^ 'world'
const result2 = slice(str, 1, 5)
//    ^ 'ello'
const result3 = slice(str, -5)
//    ^ 'world'
const result4 = slice(str, -20, 5)
//    ^ 'hello'
```

Negative indices count from the end of the string. As in the native method, an index past the start is clamped to the start. An index that isn't a whole-number literal from -999 to 999, such as a `number`, `1.5` or `1000`, gives `string`, however long the string.

```ts
const fractionalStart = slice(str, 1.5)
//    ^ string
```

_Note: see [Positions and indices](#positions-and-indices) in Known limitations._

For a template literal type, the literal characters from the start index up to the first non-literal hole (such as `${string}`) are kept. A slice that takes any part of a hole is never a guessed literal: without an end index, a slice that starts before the hole keeps it as a template; otherwise the result is non-literal, usually `string`.

```ts
declare const id: `user-${string}`
const result5 = slice(id, 0, 4)
//    ^ 'user'
const result6 = slice(id, 1)
//    ^ `ser-${string}`
const result7 = slice(id, 5)
//    ^ string
const result8 = slice(id, 0, 6)
//    ^ string
```

### split

This function is a strongly-typed counterpart of `String.prototype.split`.

```ts
import { split } from 'string-ts'

const str = 'hello-world'
const result = split(str, '-')
//    ^ ['hello', 'world']
const trailing = split('hello-world-', '-')
//    ^ ['hello', 'world', '']
```

As in the native method, a delimiter at the end of the string leaves a trailing empty string. With a union of delimiters the result is the union of each split.

### startsWith

This function is a strongly-typed counterpart of `String.prototype.startsWith`.

```ts
import { startsWith } from 'string-ts'

const result = startsWith('abc', 'a')
//    ^ true
const atPosition = startsWith('abc', 'b', 1)
//    ^ true

declare const position: number
const anyPosition = startsWith('abc', 'b', position)
//    ^ boolean
```

The result is exact for literal strings, or unions of them checked member by member, when the position is omitted or a whole-number literal under 1000 (a negative one counts as 0). Any other position, such as a `number`, `1.5` or `1000`, gives `boolean` (`true` for an empty search).

_Note: see [Positions and indices](#positions-and-indices) in Known limitations._

_See [`startsWithGuard`](#startswithguard) for a [type-guard](#type-guards) counterpart that narrows the input string instead of returning a boolean._

### toLowerCase

This function is a strongly-typed counterpart of `String.prototype.toLowerCase`.

```ts
import { toLowerCase } from 'string-ts'

const str = 'HELLO WORLD'
const result = toLowerCase(str)
//    ^ 'hello world'
```

### toUpperCase

This function is a strongly-typed counterpart of `String.prototype.toUpperCase`.

```ts
import { toUpperCase } from 'string-ts'

const str = 'hello world'
const result = toUpperCase(str)
//    ^ 'HELLO WORLD'
```

### trim

This function is a strongly-typed counterpart of `String.prototype.trim`.

```ts
import { trim } from 'string-ts'

const str = '  hello world  '
const result = trim(str)
//    ^ 'hello world'
```

### trimEnd

This function is a strongly-typed counterpart of `String.prototype.trimEnd`.

```ts
import { trimEnd } from 'string-ts'

const str = '  hello world  '
const result = trimEnd(str)
//    ^ '  hello world'
```

### trimStart

This function is a strongly-typed counterpart of `String.prototype.trimStart`.

```ts
import { trimStart } from 'string-ts'

const str = '  hello world  '
const result = trimStart(str)
//    ^ 'hello world  '
```

## Type guards

These are [type-guard](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#using-type-predicates) versions of [`includes`](#includes), [`startsWith`](#startswith), and [`endsWith`](#endswith). Instead of returning a strongly-typed boolean, they **narrow** a union of literal strings in both branches: the `if` branch keeps the members that pass the check and the `else` branch keeps the ones that fail it.

```ts
import { endsWithGuard } from 'string-ts'

declare const file: 'index.ts' | 'package.json' | 'tsconfig.json'

if (endsWithGuard(file, '.json')) {
  file
  //  ^ 'package.json' | 'tsconfig.json'
} else {
  file
  //  ^ 'index.ts'
}
```

They narrow only when the answer is known for every member of the text. A `string` or template literal text (unless the check is certain, as with an empty search), a `string` search, a union of searches that splits a member, or a position that isn't a whole-number literal under 1000 leaves it open, and the call then narrows neither branch: both keep the text as it is. See [Type guards that can't decide](#type-guards-that-cant-decide).

_Note: a TypeScript type predicate always surfaces a plain `boolean` to the caller, so these functions trade the literal `true`/`false` return of their counterparts for the ability to narrow. Reach for the plain function when you want the literal boolean, and for the `*Guard` function when you want narrowing._

### includesGuard

This function is a type-guard version of [`includes`](#includes).

```ts
import { includesGuard } from 'string-ts'

declare const reportType:
  | 'HouseCalendar'
  | 'SenateCalendar'
  | 'HouseFirstReading'

if (includesGuard(reportType, 'Calendar')) {
  reportType
  //  ^ 'HouseCalendar' | 'SenateCalendar'
} else {
  reportType
  //  ^ 'HouseFirstReading'
}
```

### startsWithGuard

This function is a type-guard version of [`startsWith`](#startswith).

```ts
import { startsWithGuard } from 'string-ts'

declare const reportType: 'HouseCalendar' | 'SenateCalendar'

if (startsWithGuard(reportType, 'House')) {
  reportType
  //  ^ 'HouseCalendar'
} else {
  reportType
  //  ^ 'SenateCalendar'
}
```

A template literal member is narrowed too when the check is certain for it:

```ts
declare const path: 'about' | `/users/${string}`

if (startsWithGuard(path, '/users')) {
  path
  //  ^ `/users/${string}`
} else {
  path
  //  ^ 'about'
}
```

### endsWithGuard

This function is a type-guard version of [`endsWith`](#endswith).

```ts
import { endsWithGuard } from 'string-ts'

declare const reportType: 'HouseCalendar' | 'HouseFirstReading'

if (endsWithGuard(reportType, 'Calendar')) {
  reportType
  //  ^ 'HouseCalendar'
} else {
  reportType
  //  ^ 'HouseFirstReading'
}
```

## Strongly-typed alternatives to common loosely-typed functions

### lowerCase

This function converts a string to `lower case` at both runtime and type levels.
_NOTE: this function will split by words and join them with `" "`, unlike `toLowerCase`._

```ts
import { lowerCase } from 'string-ts'

const str = 'HELLO-WORLD'
const result = lowerCase(str)
//    ^ 'hello world'
```

### camelCase

This function converts a string to `camelCase` at both runtime and type levels.

```ts
import { camelCase } from 'string-ts'

const str = 'hello-world'
const result = camelCase(str)
//    ^ 'helloWorld'
```

### constantCase

This function converts a string to `CONSTANT_CASE` at both runtime and type levels.

```ts
import { constantCase } from 'string-ts'

const str = 'helloWorld'
const result = constantCase(str)
//    ^ 'HELLO_WORLD'
```

### delimiterCase

This function converts a string to a new case with a custom delimiter at both runtime and type levels.

```ts
import { delimiterCase } from 'string-ts'

const str = 'helloWorld'
const result = delimiterCase(str, '.')
//    ^ 'hello.World'
```

### kebabCase

This function converts a string to `kebab-case` at both runtime and type levels.

```ts
import { kebabCase } from 'string-ts'

const str = 'helloWorld'
const result = kebabCase(str)
//    ^ 'hello-world'
```

### pascalCase

This function converts a string to `PascalCase` at both runtime and type levels.

```ts
import { pascalCase } from 'string-ts'

const str = 'hello-world'
const result = pascalCase(str)
//    ^ 'HelloWorld'
```

### snakeCase

This function converts a string to `snake_case` at both runtime and type levels.

```ts
import { snakeCase } from 'string-ts'

const str = 'helloWorld'
const result = snakeCase(str)
//    ^ 'hello_world'
```

### titleCase

This function converts a string to `Title Case` at both runtime and type levels.

```ts
import { titleCase } from 'string-ts'

const str = 'helloWorld'
const result = titleCase(str)
//    ^ 'Hello World'
```

### upperCase

This function converts a string to `UPPER CASE` at both runtime and type levels.
_NOTE: this function will split by words and join them with `" "`, unlike `toUpperCase`._

```ts
import { upperCase } from 'string-ts'

const str = 'hello-world'
const result = upperCase(str)
//    ^ 'HELLO WORLD'
```

### reverse

This function reverses a string.

```ts
import { reverse } from 'string-ts'

const str = 'Hello StringTS!'
const result = reverse(str)
//    ^ '!TSgnirtS olleH'
```

### truncate

This function truncates string if it's longer than the given maximum string length. The last characters of the truncated string are replaced with the omission string which defaults to "...".

```ts
import { truncate } from 'string-ts'

const str = '-20someVery-weird String'
const result = truncate(str, 8)
//    ^ '-20so...'
const noRoom = truncate(str, 2)
//    ^ '...'
```

When the maximum length is smaller than the omission there is no room for the sentence, so only the omission is returned.

Unions are truncated member by member, so the result holds every possible outcome:

```ts
declare const greeting: 'Hello' | 'Hello, world'
const short = truncate(greeting, 5)
//    ^ 'Hello' | 'He...'
```

A maximum length that isn't a whole-number literal from -999 to 999, such as a `number`, `8.5` or `1000`, gives `string`:

```ts
const fractional = truncate(str, 8.5)
//    ^ string
```

### words

This function identifies the words in a string and returns a tuple of words split by separators, differences in casing, numbers, and etc.
An apostrophe stays inside its word, even next to a digit, a special character or a change of casing: `words("don't 90's O'Reilly")` returns `["don't", "90's", "O'Reilly"]`.

```ts
import { words } from 'string-ts'

const str = '-20someVery-weird String'
const result = words(str)
//    ^ ['20', 'some', 'Very', 'weird', 'String']
const noWords = words('-_ ')
//    ^ []
```

A string with no words, such as an empty string or one made only of separators, gives an empty tuple.

## Strongly-typed shallow transformation of objects

### camelKeys

This function shallowly converts the keys of an object to `camelCase` at both runtime and type levels.

```ts
import { camelKeys } from 'string-ts'

const data = {
  'hello-world': {
    'foo-bar': 'baz',
  },
} as const
const result = camelKeys(data)
//    ^ { helloWorld: { 'foo-bar': 'baz' } }
```

### constantKeys

This function shallowly converts the keys of an object to `CONSTANT_CASE` at both runtime and type levels.

```ts
import { constantKeys } from 'string-ts'

const data = {
  helloWorld: {
    fooBar: 'baz',
  },
} as const
const result = constantKeys(data)
//    ^ { 'HELLO_WORLD': { 'fooBar': 'baz' } }
```

### delimiterKeys

This function shallowly converts the keys of an object to a new case with a custom delimiter at both runtime and type levels.

```ts
import { delimiterKeys } from 'string-ts'

const data = {
  'hello-world': {
    'foo-bar': 'baz',
  },
} as const
const result = delimiterKeys(data, '.')
//    ^ { 'hello.world': { 'foo-bar': 'baz' } }
```

### kebabKeys

This function shallowly converts the keys of an object to `kebab-case` at both runtime and type levels.

```ts
import { kebabKeys } from 'string-ts'

const data = {
  helloWorld: {
    fooBar: 'baz',
  },
} as const
const result = kebabKeys(data)
//    ^ { 'hello-world': { fooBar: 'baz' } }
```

### pascalKeys

This function shallowly converts the keys of an object to `PascalCase` at both runtime and type levels.

```ts
import { pascalKeys } from 'string-ts'

const data = {
  'hello-world': {
    'foo-bar': 'baz',
  },
} as const
const result = pascalKeys(data)
//    ^ { HelloWorld: { FooBar: 'baz' } }
```

### snakeKeys

This function shallowly converts the keys of an object to `snake_case` at both runtime and type levels.

```ts
import { snakeKeys } from 'string-ts'

const data = {
  helloWorld: {
    fooBar: 'baz',
  },
} as const
const result = snakeKeys(data)
//    ^ { 'hello_world': { 'fooBar': 'baz' } }
```

### replaceKeys

This function shallowly transforms the keys of an object by applying [`replace`](#replace) to each of its keys at both runtime and type levels.

```ts
import { replaceKeys } from 'string-ts'

const data = {
  helloWorld: {
    fooBar: 'baz',
  },
} as const
const result = replaceKeys(data, 'o', 'a')
//    ^ { 'hellaWorld': { 'fooBar': 'baz' } }
```

_Note: when `replace` gives `string` for the lookup or the replacement, the result has `string` keys. See [Replacement patterns and empty lookups](#replacement-patterns-and-empty-lookups) in Known limitations._

## Strongly-typed deep transformation of objects

### deepCamelKeys

This function recursively converts the keys of an object to `camelCase` at both runtime and type levels.

```ts
import { deepCamelKeys } from 'string-ts'

const data = {
  'hello-world': {
    'foo-bar': 'baz',
  },
} as const
const result = deepCamelKeys(data)
//    ^ { helloWorld: { fooBar: 'baz' } }
```

### deepConstantKeys

This function recursively converts the keys of an object to `CONSTANT_CASE` at both runtime and type levels.

```ts
import { deepConstantKeys } from 'string-ts'

const data = {
  helloWorld: {
    fooBar: 'baz',
  },
} as const
const result = deepConstantKeys(data)
//    ^ { 'HELLO_WORLD': { 'FOO_BAR': 'baz' } }
```

### deepDelimiterKeys

This function recursively converts the keys of an object to a new case with a custom delimiter at both runtime and type levels.

```ts
import { deepDelimiterKeys } from 'string-ts'

const data = {
  'hello-world': {
    'foo-bar': 'baz',
  },
} as const
const result = deepDelimiterKeys(data, '.')
//    ^ { 'hello.world': { 'foo.bar': 'baz' } }
```

### deepKebabKeys

This function recursively converts the keys of an object to `kebab-case` at both runtime and type levels.

```ts
import { deepKebabKeys } from 'string-ts'

const data = {
  helloWorld: {
    fooBar: 'baz',
  },
} as const
const result = deepKebabKeys(data)
//    ^ { 'hello-world': { 'foo-bar': 'baz' } }
```

### deepPascalKeys

This function recursively converts the keys of an object to `PascalCase` at both runtime and type levels.

```ts
import { deepPascalKeys } from 'string-ts'

const data = {
  'hello-world': {
    'foo-bar': 'baz',
  },
} as const
const result = deepPascalKeys(data)
//    ^ { HelloWorld: { FooBar: 'baz' } }
```

### deepSnakeKeys

This function recursively converts the keys of an object to `snake_case` at both runtime and type levels.

```ts
import { deepSnakeKeys } from 'string-ts'

const data = {
  helloWorld: {
    fooBar: 'baz',
  },
} as const
const result = deepSnakeKeys(data)
//    ^ { 'hello_world': { 'foo_bar': 'baz' } }
```

## Type utilities

All the functions presented in this API have associated type counterparts.

```ts
import type * as St from 'string-ts'
```

### Native TS type utilities

```ts
Capitalize<'hello world'> // 'Hello world'
Lowercase<'HELLO WORLD'> // 'hello world'
Uppercase<'hello world'> // 'HELLO WORLD'
```

### General type utilities from this library

```ts
St.CharAt<'hello world', 6> // 'w'
St.Concat<['a', 'bc', 'def']> // 'abcdef'
St.EndsWith<'abc', 'c'> // true
St.Includes<'abcde', 'bcd'> // true
St.Join<['hello', 'world'], '-'> // 'hello-world'
St.Length<'hello'> // 5
St.PadEnd<'hello', 10, '='> // 'hello====='
St.PadStart<'hello', 10, '='> // '=====hello'
St.Repeat<'abc', 3> // 'abcabcabc'
St.Replace<'hello-world', 'l', '1'> // 'he1lo-world'
St.ReplaceAll<'hello-world', 'l', '1'> // 'he11o-wor1d'
St.Reverse<'Hello World!'> // '!dlroW olleH'
St.Slice<'hello-world', -5> // 'world'
St.Split<'hello-world', '-'> // ['hello', 'world']
St.Trim<' hello world '> // 'hello world'
St.StartsWith<'abc', 'a'> // true
St.TrimEnd<' hello world '> // ' hello world'
St.TrimStart<' hello world '> // 'hello world '
St.Truncate<'hello world', 9, '[...]'> // 'hello[...]
St.Words<'hello-world'> // ['hello', 'world']

// Type-guard filters: keep the union members that satisfy the check
St.WhenIncludes<'abcde' | 'xyz', 'bcd'> // 'abcde'
St.WhenStartsWith<'abc' | 'xyz', 'a'> // 'abc'
St.WhenEndsWith<'abc' | 'xyz', 'c'> // 'abc'
```

### Casing type utilities

#### Core

```ts
St.CamelCase<'hello-world'> // 'helloWorld'
St.ConstantCase<'helloWorld'> // 'HELLO_WORLD'
St.DelimiterCase<'hello world', '.'> // 'hello.world'
St.KebabCase<'helloWorld'> // 'hello-world'
St.PascalCase<'hello-world'> // 'HelloWorld'
St.SnakeCase<'helloWorld'> // 'hello_world'
St.TitleCase<'helloWorld'> // 'Hello World'
```

##### Missing types

_Note that we do not include `UpperCase` and `LowerCase` types. These would be too close to the existing TS types `Uppercase` and `Lowercase`._

One could create either by doing like so:

```ts
type LowerCase<T extends string> = Lowercase<DelimiterCase<T, ' '>>
type UpperCase<T extends string> = Uppercase<DelimiterCase<T, ' '>>
// or
type LowerCase<T extends string> = ReturnType<typeof lowerCase<T>>
type UpperCase<T extends string> = ReturnType<typeof upperCase<T>>
```

#### Shallow object key transformation

```ts
St.CamelKeys<{
  'hello-world': { 'foo-bar': 'baz' }
}> // { helloWorld: { 'foo-bar': 'baz' } }
St.ConstantKeys<{
  helloWorld: { fooBar: 'baz' }
}> // { 'HELLO_WORLD': { fooBar: 'baz' } }
St.DelimiterKeys<{ 'hello-world': { 'foo-bar': 'baz' } }, '.'>
// { 'hello.world': { 'foo-bar': 'baz' } }
St.KebabKeys<{
  helloWorld: { fooBar: 'baz' }
}> // { 'hello-world': { fooBar: 'baz' } }
St.PascalKeys<{
  'hello-world': { 'foo-bar': 'baz' }
}> // { HelloWorld: { 'foo-bar': 'baz' } }
St.SnakeKeys<{
  helloWorld: { fooBar: 'baz' }
}> // { 'hello_world': { fooBar: 'baz' } }
```

#### Deep object key transformation

```ts
St.DeepCamelKeys<{
  'hello-world': { 'foo-bar': 'baz' }
}> // { helloWorld: { fooBar: 'baz' } }
St.DeepConstantKeys<{
  helloWorld: { fooBar: 'baz' }
}> // { 'HELLO_WORLD': { 'FOO_BAR': 'baz' } }
St.DeepDelimiterKeys<
  {
    'hello-world': { 'foo-bar': 'baz' }
  },
  '.'
> // { 'hello.world': { 'foo.bar': 'baz' } }
St.DeepKebabKeys<{
  helloWorld: { fooBar: 'baz' }
}> // { 'hello-world': { 'foo-bar': 'baz' } }
St.DeepPascalKeys<{
  'hello-world': { 'foo-bar': 'baz' }
}> // { HelloWorld: { FooBar: 'baz' } }
St.DeepSnakeKeys<{
  helloWorld: { fooBar: 'baz' }
}> // { 'hello_world': { 'foo_bar': 'baz' } }
```

### Other exported type utilities

```ts
St.IsDigit<'a'> // false
St.IsDigit<'1'> // true
St.IsLetter<'a'> // true
St.IsLetter<'1'> // false
St.IsLower<'a'> // true
St.IsLower<'A'> // false
St.IsUpper<'a'> // false
St.IsUpper<'A'> // true
St.IsSeparator<' '> // true
St.IsSeparator<'-'> // true
St.IsSeparator<'a'> // false
St.IsSpecial<'a'> // false
St.IsSpecial<'!'> // true
St.IsSpecial<' '> // false
```

## Runtime-only utilities

### deepTransformKeys

This function recursively converts the keys of an object to a custom format, but only at runtime level.

```ts
import { deepTransformKeys, toUpperCase } from 'string-ts'

const data = { helloWorld: 'baz' } as const

type MyType<T> = { [K in keyof T as Uppercase<K>]: T[K] }
const result = deepTransformKeys(data, toUpperCase) as MyType<typeof data>
//    ^ { 'HELLOWORLD': 'baz' }
```

## Known limitations

### ASCII only

`string-ts` only works with common ASCII characters. We don't plan to support international characters or emojis.

### ASCII whitespace only

At the type level, `trim`, `trimStart`, `trimEnd`, `words` and the casing functions treat only the ASCII whitespace characters (`' '`, `'\t'`, `'\n'`, `'\r'`, `'\v'`, `'\f'`) as whitespace. Non-ASCII whitespace such as a non-breaking space (`'\u00A0'`) is stripped or split on at runtime but kept in the type.

### Type-level recursion depth

TypeScript has an internal limit on how deeply it can evaluate recursive types. Some `string-ts` types rely on recursion, so past a certain input size they can't compute the exact literal. Depending on the type, the result then either falls back to a wider type such as `string` (or a template literal like `` `${string}hello` ``), or TypeScript reports a compile error, "Type instantiation is excessively deep and possibly infinite" (TS2589). The last column says which one applies.

| Function / Type | Exact-literal limit | Behaviour beyond limit |
|---|---|---|
| `repeat` / `Repeat` | count ≤ 45 | Returns `string` |
| `replaceAll` / `ReplaceAll` | ≤ 998 matches | Compile error (TS2589) |
| `padStart` / `PadStart` | padding ≤ 45 chars | Returns `` `${string}<original>` `` |
| `padEnd` / `PadEnd` | padding ≤ 45 chars | Returns `` `<original>${string}` `` |
| `split` / `Split` | ≤ 999 pieces (≤ 998 chars with an empty delimiter) | Compile error (TS2589) |
| `length` / `Length` | ≤ 998 chars | Compile error (TS2589) |
| `padStart` / `PadStart`, `padEnd` / `PadEnd` | string ≤ 998 chars and target length ≤ 999, whatever the padding | Compile error (TS2589) |
| `charAt` / `CharAt` with an index of 0 or more, `truncate` / `Truncate` with a length of 0 or more | string ≤ 998 chars | Compile error (TS2589) |
| `slice` / `Slice` with a negative index or an index of 999 | string ≤ 998 chars | Compile error (TS2589) |
| `endsWith` / `EndsWith` | text ≤ 999 chars without a position; position ≤ 998 with one, at any text length | Compile error (TS2589); a position of 1000 or more gives `boolean` |
| `startsWith` / `StartsWith`, `includes` / `Includes` | search ≤ 998 chars (`startsWith`); position ≤ 998 | Compile error (TS2589); a position of 1000 or more gives `boolean` |

Runtime behaviour is unaffected — only the inferred type changes: it widens, or the call doesn't compile.

`endsWith` with a position and `slice` with an end index take longer to check the further into the literal that position or index reaches: on a 999-character literal, about 1 s at 500 and 6 to 8 s at 998.

### Positions and indices

The `position` of `includes`, `startsWith` and `endsWith` (and of their type guards and native overrides) and the indices of `slice` give an exact type only for the values people usually write. Any other value gives a wider type that is still correct: `boolean` for the checks (`true` for an empty search) and `string` for `slice`.

| Position or index | `includes`, `startsWith`, `endsWith` | `slice` |
|---|---|---|
| Omitted | Exact | Exact |
| A whole-number literal from -999 to 999, or a union of them | Exact | Exact |
| An enum member with a whole-number value from -999 to 999 | Exact | Exact |
| A whole-number literal below -999 | Exact (counts as 0) | `string` |
| A whole-number literal of 1000 or more | `boolean` | `string` |
| `number`, a fraction such as `1.5`, a number printed with an exponent such as `1e21` or `-1e21`, an enum member with a fractional value, or a branded number such as `number & { __brand: 'id' }` | `boolean` | `string` |
| A position that may be `undefined`, such as `2 \| undefined` | `Includes`, `StartsWith` and `EndsWith` give the union of both results; the functions, their type guards and their native overrides drop `undefined` from a literal position, see [Other rare inputs](#other-rare-inputs); `number \| undefined` gives `boolean` | `Slice` gives the union of both results for the end index; for the function, see [Other rare inputs](#other-rare-inputs) |

```ts
const negative = includes('abcde', 'a', -5000)
//    ^ true
const large = includes('abcde', 'a', 1000)
//    ^ boolean
const largeIndex = slice('abcde', 1000)
//    ^ string
```

The text and the search must be string literals, or unions of them, for an exact result. A union of searches is checked member by member, so `includes('abc', search)` with `search: 'a' | 'x'` is `boolean`. A branded whole number such as `1 & { __brand: 'id' }` counts as a branded number, except on TypeScript 5.0, where it reads as the plain literal.

The index of `charAt` and the maximum length of `truncate` follow the `slice` column: exact for a whole-number literal from -999 to 999, `string` for anything else. They differ in one row: an enum member gives `string`. The target length of `padStart` and `padEnd` is the exception: a positive fraction such as `1.5` doesn't compile (TS2589).

`endsWith` passed through a generic wrapper loses its exact result: with `wrap` typed `<A extends unknown[], R>(fn: (...args: A) => R) => (...args: A) => R`, `wrap(endsWith)('abc', 'c')` is `boolean`. `includes` and `startsWith` keep theirs.

### Replacement patterns and empty lookups

`replace` and `replaceAll` give `string` when the lookup is an empty string, or when the replacement has one of the `$$`, `$&`, `` $` `` and `$'` patterns. `replaceKeys` then gives an object with `string` keys.

```ts
const doubled = replaceAll('a-b-c', '-', '$&$&')
//    ^ string
const spaced = replaceAll('abc', '', '-')
//    ^ string
const price = replace('10 USD', ' USD', '$')
//    ^ '10$'
```

### Type guards that can't decide

`includesGuard`, `startsWithGuard` and `endsWithGuard` narrow only when the check is `true` or `false` for every member of the text. When it could go either way for some member, as with a `string` text, a `string` search, a union of searches that splits a member, or a position that isn't a whole-number literal under 1000, both branches keep the text as it is.

```ts
declare const path: string

if (startsWithGuard(path, '/api')) {
  path
  //  ^ string
} else {
  path
  //  ^ string
}
```

For the same reason, a callback that combines another check with a guard on a `string` is not a type guard itself: `paths.filter((path) => path !== null && startsWithGuard(path, '/api'))` gives `(string | null)[]`. Narrow in a step of its own instead:

```ts
declare const paths: (string | null)[]

const apiPaths = paths
  .filter((path): path is string => path !== null)
  .filter((path) => startsWithGuard(path, '/api'))
//    ^ string[]
```

### Other rare inputs

These inputs give a type that doesn't match the runtime result:

- A template literal type with an `any` hole, such as `` `a${any}` ``, is taken for a string literal, and on TypeScript 5.0 so is a branded string such as `string & { __brand: 'id' }`. Functions that give a wide type for a non-literal string can then give one that is too narrow. With `id` typed `` `a${any}` ``, `kebabCase(id)` is `` `a-${Lowercase<any>}` `` and `length(id)` is `2`, though `kebabCase('abc')` is `'abc'` and `length('abc')` is `3`. On TypeScript 5.0, `length(token)` with `token` typed `string & { __brand: 'id' }` is `1`.
- `Repeat<'abc', -0.5>` and `repeat('abc', -0.5)` are `never`, while the runtime returns `''`.
- The `slice` function and the native `slice` override drop `undefined` from an index typed `2 | undefined`: with `end` typed `2 | undefined`, `slice('abc', 1, end)` is typed `'b'` but returns `'bc'` when `end` is `undefined`.
- `includes`, `startsWith` and `endsWith`, their type guards and their native overrides drop `undefined` from a position typed `2 | undefined` in the same way: with `position` typed `2 | undefined`, `startsWith('abc', 'c', position)` is typed `true` but returns `false` when `position` is `undefined`, and `startsWithGuard` narrows as if the position were `2`. A position typed `number | undefined` gives `boolean`, and the guards don't narrow.

## 🎙️ Interview

For a deeper dive into the code, reasoning, and how this library came to be, check out this interview with the author of StringTs on the Michigan TypeScript Meetup.

[![StringTs on Michigan TS](https://img.youtube.com/vi/dOXpkAmmahw/0.jpg)](https://www.youtube.com/watch?v=dOXpkAmmahw)

## 🐝 Contributors

Thanks goes to these wonderful people ([emoji key](https://allcontributors.org/docs/en/emoji-key)):

<!-- ALL-CONTRIBUTORS-LIST:START - Do not remove or modify this section -->
<!-- markdownlint-disable -->
<table>
  <tbody>
    <tr>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/gustavoguichard"><img src="https://avatars.githubusercontent.com/u/566971?v=4?s=100" width="100px;" alt="Guga Guichard"/><br /><sub><b>Guga Guichard</b></sub></a><br /><a href="https://github.com/gustavoguichard/string-ts/commits?author=gustavoguichard" title="Code">💻</a> <a href="#projectManagement-gustavoguichard" title="Project Management">📆</a> <a href="#promotion-gustavoguichard" title="Promotion">📣</a> <a href="#maintenance-gustavoguichard" title="Maintenance">🚧</a> <a href="https://github.com/gustavoguichard/string-ts/commits?author=gustavoguichard" title="Documentation">📖</a> <a href="https://github.com/gustavoguichard/string-ts/issues?q=author%3Agustavoguichard" title="Bug reports">🐛</a> <a href="#infra-gustavoguichard" title="Infrastructure (Hosting, Build-Tools, etc)">🚇</a> <a href="#question-gustavoguichard" title="Answering Questions">💬</a> <a href="#research-gustavoguichard" title="Research">🔬</a> <a href="https://github.com/gustavoguichard/string-ts/pulls?q=is%3Apr+reviewed-by%3Agustavoguichard" title="Reviewed Pull Requests">👀</a> <a href="#ideas-gustavoguichard" title="Ideas, Planning, & Feedback">🤔</a> <a href="#example-gustavoguichard" title="Examples">💡</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/jly36963"><img src="https://avatars.githubusercontent.com/u/33426811?v=4?s=100" width="100px;" alt="Landon Yarrington"/><br /><sub><b>Landon Yarrington</b></sub></a><br /><a href="https://github.com/gustavoguichard/string-ts/commits?author=jly36963" title="Code">💻</a> <a href="#maintenance-jly36963" title="Maintenance">🚧</a> <a href="https://github.com/gustavoguichard/string-ts/commits?author=jly36963" title="Documentation">📖</a> <a href="https://github.com/gustavoguichard/string-ts/pulls?q=is%3Apr+reviewed-by%3Ajly36963" title="Reviewed Pull Requests">👀</a> <a href="#ideas-jly36963" title="Ideas, Planning, & Feedback">🤔</a> <a href="#example-jly36963" title="Examples">💡</a> <a href="#question-jly36963" title="Answering Questions">💬</a> <a href="https://github.com/gustavoguichard/string-ts/issues?q=author%3Ajly36963" title="Bug reports">🐛</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/p9f"><img src="https://avatars.githubusercontent.com/u/20539361?v=4?s=100" width="100px;" alt="Guillaume"/><br /><sub><b>Guillaume</b></sub></a><br /><a href="https://github.com/gustavoguichard/string-ts/commits?author=p9f" title="Code">💻</a> <a href="#maintenance-p9f" title="Maintenance">🚧</a> <a href="https://github.com/gustavoguichard/string-ts/commits?author=p9f" title="Documentation">📖</a> <a href="https://github.com/gustavoguichard/string-ts/issues?q=author%3Ap9f" title="Bug reports">🐛</a> <a href="#infra-p9f" title="Infrastructure (Hosting, Build-Tools, etc)">🚇</a> <a href="#question-p9f" title="Answering Questions">💬</a> <a href="#ideas-p9f" title="Ideas, Planning, & Feedback">🤔</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://totaltypescript.com"><img src="https://avatars.githubusercontent.com/u/28293365?v=4?s=100" width="100px;" alt="Matt Pocock"/><br /><sub><b>Matt Pocock</b></sub></a><br /><a href="https://github.com/gustavoguichard/string-ts/commits?author=mattpocock" title="Documentation">📖</a> <a href="https://github.com/gustavoguichard/string-ts/commits?author=mattpocock" title="Code">💻</a> <a href="#promotion-mattpocock" title="Promotion">📣</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://luca.md"><img src="https://avatars.githubusercontent.com/u/1881266?v=4?s=100" width="100px;" alt="Andrew Luca"/><br /><sub><b>Andrew Luca</b></sub></a><br /><a href="https://github.com/gustavoguichard/string-ts/commits?author=iamandrewluca" title="Documentation">📖</a> <a href="#promotion-iamandrewluca" title="Promotion">📣</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/mjuksel"><img src="https://avatars.githubusercontent.com/u/10691584?v=4?s=100" width="100px;" alt="Mjuksel"/><br /><sub><b>Mjuksel</b></sub></a><br /><a href="https://github.com/gustavoguichard/string-ts/commits?author=mjuksel" title="Code">💻</a> <a href="#ideas-mjuksel" title="Ideas, Planning, & Feedback">🤔</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://huguesverlin.fr"><img src="https://avatars.githubusercontent.com/u/9151470?v=4?s=100" width="100px;" alt="hverlin"/><br /><sub><b>hverlin</b></sub></a><br /><a href="https://github.com/gustavoguichard/string-ts/commits?author=hverlin" title="Code">💻</a></td>
    </tr>
  </tbody>
</table>

<!-- markdownlint-restore -->

<!-- ALL-CONTRIBUTORS-LIST:END -->

This project follows the [all-contributors](https://github.com/all-contributors/all-contributors) specification. Contributions of any kind welcome!

StringTs logo by [NUMI](https://github.com/numi-hq/open-design):

[<img src="https://raw.githubusercontent.com/numi-hq/open-design/main/assets/numi-lockup.png" alt="NUMI Logo" style="width: 200px;"/>](https://numi.tech/?ref=string-ts)

## 🫶 Acknowledgements

This library got a lot of inspiration from libraries such as [lodash](https://github.com/lodash/lodash), [ts-reset](https://github.com/total-typescript/ts-reset), [type-fest](https://github.com/sindresorhus/type-fest), [HOTScript](https://github.com/gvergnaud/hotscript), and many others.
