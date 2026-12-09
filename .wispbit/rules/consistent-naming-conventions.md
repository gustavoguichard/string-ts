---
include: *.ts, *.tsx
---

# Consistent Naming Conventions

Maintain consistent naming patterns throughout the codebase to improve readability and predictability.

## Naming Guidelines

1. **Functions**: Use `lowerCamelCase` for all function names (e.g., `camelCase`, `trimStart`)
2. **Types**: Use `PascalCase` for all type definitions (e.g., `CamelCase`, `TrimStart`)
3. **Files**: Use `kebab-case` for all filenames (e.g., `camel-case.ts`, `trim-start.ts`)
4. **Case Transformations**: Prefer direct naming (e.g., `camelCase`) over "to" prefix (e.g., `toCamelCase`)

## Renamed Functions

When renaming a public function, keep the old name as a `@deprecated` alias until the next major version, then remove it:

```typescript
/**
 * @deprecated
 * Use `newName` instead.
 */
export const oldName = newName
```

## Examples

### Good ✅
```typescript
// Type definition in PascalCase
export type KebabCase<T extends string> = Lowercase<
  DelimiterCase<RemoveApostrophe<T>, '-'>
>

// Function in lowerCamelCase
export function kebabCase<T extends string>(str: T): KebabCase<T> {
  return toLowerCase(delimiterCase(removeApostrophe(str), '-'))
}
```

### Bad ❌
```typescript
// Inconsistent naming
export type kebab_case<T extends string> = Lowercase<
  DelimiterCase<RemoveApostrophe<T>, '-'>
>

export function KebabCase<T extends string>(str: T) {
  return toLowerCase(delimiterCase(removeApostrophe(str), '-'))
}

// "to" prefix on a case transformation
export const toKebabCase = kebabCase
```