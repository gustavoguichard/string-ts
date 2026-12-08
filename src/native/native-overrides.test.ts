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
    const expected = 'b'
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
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

  test('test 6', () => {
    const result = 'abc'.endsWith('b', 2.5)
    const expected = true
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('test 7', () => {
    const result = 'abc'.endsWith('c', undefined as 2.5 | undefined)
    expect(result).toEqual(true)
    type test = Expect<Equal<typeof result, boolean>>
  })

  test('test 8', () => {
    const result = 'abc'.endsWith('b', 2 as 2 | undefined)
    expect(result).toEqual(true)
    type test = Expect<Equal<typeof result, boolean>>
  })

  test('test 9', () => {
    const result = 'abc'.endsWith('c', undefined)
    const expected = true
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('test 10', () => {
    const result = ('ab' as 'ab' | 'abc').endsWith('b')
    expect(result).toEqual(true)
    type test = Expect<Equal<typeof result, boolean>>
  })

  test('test 11', () => {
    const result = String.prototype.endsWith.call('abc', 'b')
    expect(result).toEqual(false)
    type test = Expect<Equal<typeof result, boolean>>
  })

  test('test 12', () => {
    const result = String.prototype.endsWith.call('abc', 'b', 2)
    expect(result).toEqual(true)
    type test = Expect<Equal<typeof result, boolean>>
  })

  test('test 13', () => {
    const result = 'abc'.endsWith('', 1.5 as number)
    const expected = true
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('test 14', () => {
    const result = 'abc'.endsWith('', undefined as number | undefined)
    const expected = true
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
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

  test('test 5', () => {
    const result = 'abc'.includes('b', 1.5)
    const expected = true
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('test 6', () => {
    const search = 'ca' as 'ab' | 'ca'
    const result = 'abc'.includes(search)
    expect(result).toEqual(false)
    type test = Expect<Equal<typeof result, boolean>>
  })

  test('test 7', () => {
    const position = undefined as 1.5 | undefined
    const result = 'abc'.includes('a', position)
    expect(result).toEqual(true)
    type test = Expect<Equal<typeof result, boolean>>
  })

  test('test 8', () => {
    const position = 2 as 2 | undefined
    const result = 'abc'.includes('a', position)
    expect(result).toEqual(false)
    type test = Expect<Equal<typeof result, boolean>>
  })

  test('test 9', () => {
    const result = 'abc'.includes('a', undefined)
    const expected = true
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('test 10', () => {
    const result = 'abc'.includes('a')
    const expected = true
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })
  test('test 11', () => {
    const result = String.prototype.includes.call('abc', 'b')
    expect(result).toEqual(true)
    type test = Expect<Equal<typeof result, boolean>>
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
})

describe('String.prototype.replaceAll', () => {
  test('test 1', () => {
    const result = 'a.b.c'.replaceAll('.', ',')
    const expected = 'a,b,c'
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

  test('test 5', () => {
    const result = 'abc'.startsWith('b', 1.5)
    const expected = true
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('test 6', () => {
    const result = 'ab'.startsWith('a', -1 as -1 | 2)
    expect(result).toEqual(true)
    type test = Expect<Equal<typeof result, boolean>>
  })

  test('test 7', () => {
    const position = undefined as 1.5 | undefined
    const result = 'abc'.startsWith('b', position)
    expect(result).toEqual(false)
    type test = Expect<Equal<typeof result, boolean>>
  })

  test('test 8', () => {
    const position = 2 as 2 | undefined
    const result = 'abc'.startsWith('c', position)
    expect(result).toEqual(true)
    type test = Expect<Equal<typeof result, boolean>>
  })

  test('test 9', () => {
    const result = 'abc'.startsWith('a', undefined)
    const expected = true
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('test 10', () => {
    const result = String.prototype.startsWith.call('abc', 'b')
    expect(result).toEqual(false)
    type test = Expect<Equal<typeof result, boolean>>
  })

  test('test 11', () => {
    const result = String.prototype.startsWith.call('abc', 'b', 1)
    expect(result).toEqual(true)
    type test = Expect<Equal<typeof result, boolean>>
  })

  test('test 12', () => {
    const rest = [1] as [] | [number]
    const result = 'abc'.startsWith('b', ...rest)
    expect(result).toEqual(true)
    type test = Expect<Equal<typeof result, boolean>>
  })

  test('test 13', () => {
    const result = 'abc'.startsWith('', 1.5 as number)
    const expected = true
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
  })

  test('test 14', () => {
    const result = 'abc'.startsWith('', undefined as number | undefined)
    const expected = true
    expect(result).toEqual(expected)
    type test = Expect<Equal<typeof result, typeof expected>>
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

enum Offset {
  Zero,
  One,
  Two,
}

describe('String.prototype methods with a numeric enum index', () => {
  test('should resolve the member as its value', () => {
    const char = 'abc'.charAt(Offset.One)
    expect(char).toEqual('b')
    type test1 = Expect<Equal<typeof char, 'b'>>

    const sliced = 'abc'.slice(Offset.One, Offset.Two)
    expect(sliced).toEqual('b')
    type test2 = Expect<Equal<typeof sliced, 'b'>>

    const starts = 'abc'.startsWith('b', Offset.One)
    expect(starts).toBe(true)
    type test3 = Expect<Equal<typeof starts, true>>

    const included = 'abc'.includes('a', Offset.One)
    expect(included).toBe(false)
    type test4 = Expect<Equal<typeof included, false>>

    const ends = 'abc'.endsWith('b', Offset.Two)
    expect(ends).toBe(true)
    type test5 = Expect<Equal<typeof ends, true>>

    const repeated = 'ab'.repeat(Offset.Two)
    expect(repeated).toEqual('abab')
    type test6 = Expect<Equal<typeof repeated, 'abab'>>
  })
})

describe('String.prototype methods with a branded number position', () => {
  type Index = number & { __brand: 'Index' }
  const long =
    'abcdefghijabcdefghijabcdefghijabcdefghijabcdefghijabcdefghij' as const

  test('should type the result as with a number', () => {
    const starts = long.startsWith('a', 10 as Index)
    expect(starts).toBe(true)
    type test1 = Expect<Equal<typeof starts, boolean>>

    const included = long.includes('x', 10 as Index)
    expect(included).toBe(false)
    type test2 = Expect<Equal<typeof included, false>>

    const ends = long.endsWith('j', 11 as Index)
    expect(ends).toBe(false)
    type test3 = Expect<Equal<typeof ends, boolean>>

    const padded = 'ab'.padStart(4 as Index)
    expect(padded).toEqual('  ab')
    type test4 = Expect<Equal<typeof padded, string>>

    const paddedEnd = 'ab'.padEnd(4 as Index)
    expect(paddedEnd).toEqual('ab  ')
    type test5 = Expect<Equal<typeof paddedEnd, string>>
  })
})
