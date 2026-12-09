describe('Array.prototype.join', () => {
  test('test 1', () => {
    const testArray = ['a', 'b', 'c'] as const
    const result = testArray.join(', ')
    const expected = 'a, b, c'
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })
})

describe('String.prototype.charAt', () => {
  test('test 1', () => {
    const result = 'abcdef'.charAt(2)
    const expected = 'c'
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('test 2', () => {
    const result = 'abcdef'.charAt(6)
    const expected = ''
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('test 3', () => {
    const result = 'abcdef'.charAt(-1)
    const expected = ''
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('test 4', () => {
    const result = 'abcdef'.charAt(1.5)
    expect(result).toEqual('b')
    type test = Expect<Equal<typeof result, string>>
  })

  test('test 5', () => {
    const data = 'ab' as 'ab' | 'abcdef'
    const result = data.charAt(3)
    expect(result).toEqual('')
    type test = Expect<Equal<typeof result, '' | 'd'>>
  })
})

describe('String.prototype.concat', () => {
  test('test 1', () => {
    const result = 'abc'.concat('d')
    const expected = 'abcd'
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })
})

describe('String.prototype.endsWith', () => {
  test('test 1', () => {
    const result = 'abc'.endsWith('c')
    const expected = true
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('test 2', () => {
    const result = 'abc'.endsWith('d')
    const expected = false
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('test 3', () => {
    const result = 'a,b,c'.endsWith('b,c', 5)
    const expected = true
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('test 4', () => {
    const result = 'a,b,c'.endsWith('b,c', 4)
    const expected = false
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('test 5', () => {
    const result = 'abc'.endsWith('', -1)
    const expected = true
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('a union of searches is checked per member', () => {
    const result = 'abc'.endsWith('c' as 'c' | 'x')
    expect(result).toEqual(true)
    type test = Expect<Equal<typeof result, boolean>>
  })

  test('known limitation: a position typed 2 | undefined is read as 2', () => {
    const position = undefined as 2 | undefined
    const result = 'abc'.endsWith('b', position)
    expect(result).toEqual(false)
    type test = Expect<Equal<typeof result, true>>
  })

  test('a position typed number | undefined gives boolean', () => {
    const position = undefined as number | undefined
    const result = 'abc'.endsWith('b', position)
    expect(result).toEqual(false)
    type test = Expect<Equal<typeof result, boolean>>
  })

  test('a fractional position gives boolean', () => {
    const result = 'abc'.endsWith('b', 2.5)
    expect(result).toEqual(true)
    type test = Expect<Equal<typeof result, boolean>>
  })
})

describe('String.prototype.includes', () => {
  test('test 1', () => {
    const result = 'abc'.includes('b')
    const expected = true
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('test 2', () => {
    const result = 'abc'.includes('d')
    const expected = false
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('test 3', () => {
    const result = 'abc'.includes('b', 1)
    const expected = true
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('test 4', () => {
    const result = 'abc'.includes('b', 2)
    const expected = false
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('a union of searches is checked per member', () => {
    const result = 'abc'.includes('a' as 'a' | 'x')
    expect(result).toEqual(true)
    type test = Expect<Equal<typeof result, boolean>>
  })

  test('known limitation: a position typed 1 | undefined is read as 1', () => {
    const position = undefined as 1 | undefined
    const result = 'abc'.includes('a', position)
    expect(result).toEqual(true)
    type test = Expect<Equal<typeof result, false>>
  })

  test('a position typed number | undefined gives boolean', () => {
    const position = undefined as number | undefined
    const result = 'abc'.includes('a', position)
    expect(result).toEqual(true)
    type test = Expect<Equal<typeof result, boolean>>
  })

  test('a negative position is clamped to 0', () => {
    const result = 'abc'.includes('a', -1)
    const expected = true
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('a fractional position gives boolean, or true for an empty search', () => {
    const result = 'abc'.includes('b', 1.5)
    expect(result).toEqual(true)
    type test1 = Expect<Equal<typeof result, boolean>>
    const empty = 'abc'.includes('', 1.5)
    expect(empty).toEqual(true)
    type test2 = Expect<Equal<typeof empty, true>>
  })
})

describe('String.prototype.padEnd', () => {
  test('test 1', () => {
    const result = 'abc'.padEnd(10, '-')
    const expected = 'abc-------'
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('test 2', () => {
    const result = 'abc'.padEnd(10)
    const expected = 'abc       '
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })
})

describe('String.prototype.padStart', () => {
  test('test 1', () => {
    const result = 'abc'.padStart(10, '-')
    const expected = '-------abc'
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('test 2', () => {
    const result = 'abc'.padStart(10)
    const expected = '       abc'
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })
})

describe('String.prototype.repeat', () => {
  test('test 1', () => {
    const result = 'abc'.repeat(3)
    const expected = 'abcabcabc'
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('test 2', () => {
    const result = 'abc'.repeat(0)
    const expected = ''
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })
})

describe('String.prototype.slice', () => {
  test('test 1', () => {
    const result = 'abcdef'.slice(2, 4)
    const expected = 'cd'
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('test 2', () => {
    const result = 'abcdef'.slice(3)
    const expected = 'def'
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('test 3', () => {
    const result = 'abcdef'.slice()
    const expected = 'abcdef'
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('test 4', () => {
    const value: string = 'abcdef'
    const result = value.slice()
    expect(result).toEqual('abcdef')
    type test = Expect<Equal<typeof result, string>>

    const result2 = value.slice(0)
    expect(result2).toEqual('abcdef')
    type test2 = Expect<Equal<typeof result2, string>>
  })
})

describe('String.prototype.replace', () => {
  test('test 1', () => {
    const result = 'a.b.c'.replace('.', ',')
    const expected = 'a,b.c'
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('empty lookup', () => {
    const result = 'abc'.replace('', '-')
    expect(result).toEqual('-abc')
    type test = Expect<Equal<typeof result, string>>
  })

  test('replacement pattern', () => {
    const result = 'a.b.c'.replace('.', '$&$&')
    expect(result).toEqual('a..b.c')
    type test = Expect<Equal<typeof result, string>>
  })
})

describe('String.prototype.replaceAll', () => {
  test('test 1', () => {
    const result = 'a.b.c'.replaceAll('.', ',')
    const expected = 'a,b,c'
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('empty lookup', () => {
    const result = 'abc'.replaceAll('', '-')
    expect(result).toEqual('-a-b-c-')
    type test = Expect<Equal<typeof result, string>>
  })

  test('replacement pattern', () => {
    const result = 'a.b.c'.replaceAll('.', '$&$&')
    expect(result).toEqual('a..b..c')
    type test = Expect<Equal<typeof result, string>>
  })
})

describe('String.prototype.slice', () => {
  test('test 1', () => {
    const result = 'abcdef'.slice(2, 4)
    const expected = 'cd'
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('test 2', () => {
    const result = 'abcdef'.slice(3)
    const expected = 'def'
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('test 3', () => {
    const result = 'abcdef'.slice()
    const expected = 'abcdef'
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })
})

describe('String.prototype.split', () => {
  test('test 1', () => {
    const result = 'a,b,c'.split(',')
    const expected = ['a', 'b', 'c'] as const
    type Mutable<T extends readonly unknown[]> = [...T]
    type Expected = Mutable<typeof expected>
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, Expected>>
  })
})

describe('String.prototype.startsWith', () => {
  test('test 1', () => {
    const result = 'abc'.startsWith('a')
    const expected = true
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('test 2', () => {
    const result = 'abc'.startsWith('b')
    const expected = false
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('test 3', () => {
    const result = 'abc'.startsWith('b', 1)
    const expected = true
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('test 4', () => {
    const result = 'abc'.startsWith('b', 2)
    const expected = false
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('a negative position in a union is clamped to 0', () => {
    const result = 'abc'.startsWith('a', -1 as -1 | 1)
    expect(result).toEqual(true)
    type test = Expect<Equal<typeof result, boolean>>
  })

  test('known limitation: a position typed 1 | undefined is read as 1', () => {
    const position = undefined as 1 | undefined
    const result = 'abc'.startsWith('b', position)
    expect(result).toEqual(false)
    type test = Expect<Equal<typeof result, true>>
  })

  test('a position typed number | undefined gives boolean', () => {
    const position = undefined as number | undefined
    const result = 'abc'.startsWith('b', position)
    expect(result).toEqual(false)
    type test = Expect<Equal<typeof result, boolean>>
  })

  test('a fractional position gives boolean', () => {
    const result = 'abc'.startsWith('b', 1.5)
    expect(result).toEqual(true)
    type test = Expect<Equal<typeof result, boolean>>
  })
})

describe('String.prototype.toLowerCase', () => {
  test('test 1', () => {
    const result = 'ABC'.toLowerCase()
    const expected = 'abc'
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })
})

describe('String.prototype.toUpperCase', () => {
  test('test 1', () => {
    const result = 'abc'.toUpperCase()
    const expected = 'ABC'
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })
})

describe('String.prototype.trim', () => {
  test('test 1', () => {
    const result = '  foo  '.trim()
    const expected = 'foo'
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })
})

describe('String.prototype.trimEnd', () => {
  test('test 1', () => {
    const result = '  foo  '.trimEnd()
    const expected = '  foo'
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })
})

describe('String.prototype.trimStart', () => {
  test('test 1', () => {
    const result = '  foo  '.trimStart()
    const expected = 'foo  '
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })
})

describe('String.prototype.slice with a number index', () => {
  type Ten = 'abcdefghij'
  type Text60 = `${Ten}${Ten}${Ten}${Ten}${Ten}${Ten}`
  type Text300 = `${Text60}${Text60}${Text60}${Text60}${Text60}`
  const index = 2 as number

  test('test 1', () => {
    const text = 'abcdefghij'.repeat(6) as Text60
    const result = text.slice(index)
    expect(result).toHaveLength(58)
    type test = Expect<Equal<typeof result, string>>

    const result2 = text.slice(index, index)
    expect(result2).toEqual('')
    type test2 = Expect<Equal<typeof result2, string>>

    const result3 = text.slice(2, index)
    expect(result3).toEqual('')
    type test3 = Expect<Equal<typeof result3, string>>
  })

  test('test 2', () => {
    const text = 'abcdefghij'.repeat(30) as Text300
    const result = text.slice(index)
    expect(result).toHaveLength(298)
    type test = Expect<Equal<typeof result, string>>

    const result2 = text.slice(index, index)
    expect(result2).toEqual('')
    type test2 = Expect<Equal<typeof result2, string>>

    const result3 = text.slice(index, 4)
    expect(result3).toEqual('cd')
    type test3 = Expect<Equal<typeof result3, string>>
  })
})

describe('String.prototype position methods as values', () => {
  test('are assignable to a function type with an optional position', () => {
    type Check = (this: string, search: string, position?: number) => boolean
    const checks: Check[] = [
      String.prototype.includes,
      String.prototype.startsWith,
      String.prototype.endsWith,
    ]
    expect(checks.map((check) => check.call('abc', 'b', 1))).toEqual([
      true,
      true,
      false,
    ])
  })

  test('can be bound and passed as a callback typed with an optional position', () => {
    const run = (fn: (search: string, position?: number) => boolean) =>
      fn('b', 1)
    expect(run('abc'.includes.bind('abc'))).toBe(true)
    expect(run('abc'.startsWith.bind('abc'))).toBe(true)
    expect(run('abc'.endsWith.bind('abc'))).toBe(false)
  })

  test('can be called with their spread Parameters', () => {
    const text = 'abc' as string
    const includes = (...args: Parameters<typeof text.includes>) =>
      text.includes(...args)
    const startsWith = (...args: Parameters<typeof text.startsWith>) =>
      text.startsWith(...args)
    const endsWith = (...args: Parameters<typeof text.endsWith>) =>
      text.endsWith(...args)
    expect([includes('b', 1), startsWith('b', 1), endsWith('b', 2)]).toEqual([
      true,
      true,
      true,
    ])
    expect([includes('a'), startsWith('b'), endsWith('b')]).toEqual([
      true,
      false,
      false,
    ])
  })
})
