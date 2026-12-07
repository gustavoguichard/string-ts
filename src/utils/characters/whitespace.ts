export const WHITESPACES = [' ', '\t', '\n', '\r', '\v', '\f'] as const

export type Whitespace = (typeof WHITESPACES)[number]
