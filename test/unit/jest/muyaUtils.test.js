// Mock browser-dependent modules before imports
jest.mock('../../../src/muya/lib/utils/dompurify', () => ({
  __esModule: true,
  default: (html) => html,
  isValidAttribute: () => true
}))

jest.mock('../../../src/muya/lib/config', () => ({
  URL_REG: /^http(s)?:\/\/([a-z0-9\-._~]+\.[a-z]{2,}|[0-9.]+|localhost|\[[a-f0-9.:]+\])(:[0-9]{1,5})?\/[\S]+/i,
  DATA_URL_REG: /^data:image\/[\w+-]+(;[\w-]+=[\w-]+|;base64)*,[a-zA-Z0-9+/]+={0,2}$/,
  IMAGE_EXT_REG: /\.(?:jpeg|jpg|png|gif|svg|webp)(?=\?|$)/i,
  isWin: false,
  isOsx: false
}))

import {
  isOdd,
  isEven,
  isLengthEven,
  snakeToCamel,
  camelToSnake,
  conflict,
  union,
  deepCopy,
  deepCopyArray,
  escapeHTML,
  unescapeHTML,
  escapeInBlockHtml,
  wordCount,
  collectFootnotes,
  deepClone
} from '../../../src/muya/lib/utils/index'

describe('muya/lib/utils/index', () => {
  describe('isOdd', () => {
    it('should return true for odd numbers', () => {
      expect(isOdd(1)).toBe(true)
      expect(isOdd(3)).toBe(true)
      expect(isOdd(99)).toBe(true)
    })

    it('should return false for even numbers', () => {
      expect(isOdd(0)).toBe(false)
      expect(isOdd(2)).toBe(false)
      expect(isOdd(100)).toBe(false)
    })

    it('should handle negative numbers', () => {
      expect(isOdd(-1)).toBe(true)
      expect(isOdd(-2)).toBe(false)
      expect(isOdd(-3)).toBe(true)
    })
  })

  describe('isEven', () => {
    it('should return true for even numbers', () => {
      expect(isEven(0)).toBe(true)
      expect(isEven(2)).toBe(true)
      expect(isEven(100)).toBe(true)
    })

    it('should return false for odd numbers', () => {
      expect(isEven(1)).toBe(false)
      expect(isEven(3)).toBe(false)
      expect(isEven(99)).toBe(false)
    })

    it('should handle negative numbers', () => {
      expect(isEven(-2)).toBe(true)
      expect(isEven(-1)).toBe(false)
    })
  })

  describe('isLengthEven', () => {
    it('should return true for even-length strings', () => {
      expect(isLengthEven('ab')).toBe(true)
      expect(isLengthEven('abcd')).toBe(true)
      expect(isLengthEven('')).toBe(true)
    })

    it('should return false for odd-length strings', () => {
      expect(isLengthEven('a')).toBe(false)
      expect(isLengthEven('abc')).toBe(false)
    })

    it('should default to empty string', () => {
      expect(isLengthEven()).toBe(true)
    })
  })

  describe('snakeToCamel', () => {
    it('should convert snake_case to camelCase', () => {
      expect(snakeToCamel('hello_world')).toBe('helloWorld')
      expect(snakeToCamel('foo_bar_baz')).toBe('fooBarBaz')
    })

    it('should handle no underscores', () => {
      expect(snakeToCamel('hello')).toBe('hello')
    })

    it('should handle single character after underscore', () => {
      expect(snakeToCamel('a_b')).toBe('aB')
    })

    it('should not change uppercase letters without underscore prefix', () => {
      expect(snakeToCamel('helloWorld')).toBe('helloWorld')
    })
  })

  describe('camelToSnake', () => {
    it('should convert camelCase to kebab-case', () => {
      expect(camelToSnake('helloWorld')).toBe('hello-world')
      expect(camelToSnake('fooBarBaz')).toBe('foo-bar-baz')
    })

    it('should handle no uppercase letters', () => {
      expect(camelToSnake('hello')).toBe('hello')
    })

    it('should handle consecutive uppercase letters', () => {
      expect(camelToSnake('XMLParser')).toBe('-x-m-l-parser')
    })

    it('should handle single uppercase letter', () => {
      expect(camelToSnake('aB')).toBe('a-b')
    })
  })

  describe('conflict', () => {
    it('should return true for overlapping ranges', () => {
      expect(conflict([1, 5], [3, 7])).toBe(true)
      expect(conflict([1, 5], [5, 7])).toBe(true)
    })

    it('should return false for non-overlapping ranges', () => {
      expect(conflict([1, 3], [5, 7])).toBe(false)
      expect(conflict([5, 7], [1, 3])).toBe(false)
    })

    it('should return true for contained ranges', () => {
      expect(conflict([1, 10], [3, 5])).toBe(true)
      expect(conflict([3, 5], [1, 10])).toBe(true)
    })

    it('should return true for identical ranges', () => {
      expect(conflict([1, 5], [1, 5])).toBe(true)
    })
  })

  describe('union', () => {
    it('should return intersection when ranges overlap with token first', () => {
      const result = union(
        { start: 2, end: 8 },
        { start: 5, end: 10, active: true }
      )
      expect(result).toEqual({ start: 5, end: 8, active: true })
    })

    it('should return intersection when line start is less than token start', () => {
      const result = union(
        { start: 5, end: 10 },
        { start: 2, end: 8, active: false }
      )
      expect(result).toEqual({ start: 5, end: 8, active: false })
    })

    it('should return null for non-overlapping ranges', () => {
      const result = union(
        { start: 1, end: 3 },
        { start: 5, end: 7, active: true }
      )
      expect(result).toBeNull()
    })

    it('should return null when ranges are adjacent but not overlapping', () => {
      const result = union(
        { start: 1, end: 3 },
        { start: 3, end: 7, active: true }
      )
      expect(result).toBeNull()
    })
  })

  describe('deepCopy', () => {
    it('should create a deep copy of a simple object', () => {
      const obj = { a: 1, b: 'hello', c: true }
      const copy = deepCopy(obj)
      expect(copy).toEqual(obj)
      expect(copy).not.toBe(obj)
    })

    it('should create a deep copy of nested objects', () => {
      const obj = { a: { b: { c: 1 } } }
      const copy = deepCopy(obj)
      expect(copy).toEqual(obj)
      expect(copy.a).not.toBe(obj.a)
      expect(copy.a.b).not.toBe(obj.a.b)
    })

    it('should handle arrays in objects', () => {
      const obj = { arr: [1, 2, 3] }
      const copy = deepCopy(obj)
      expect(copy).toEqual(obj)
      expect(copy.arr).not.toBe(obj.arr)
    })

    it('should handle null values', () => {
      const obj = { a: null, b: 1 }
      const copy = deepCopy(obj)
      expect(copy).toEqual(obj)
    })

    it('should handle mixed types', () => {
      const obj = { str: 'hello', num: 42, bool: false, nil: null, undef: undefined }
      const copy = deepCopy(obj)
      expect(copy.str).toBe('hello')
      expect(copy.num).toBe(42)
      expect(copy.bool).toBe(false)
      expect(copy.nil).toBeNull()
    })
  })

  describe('deepCopyArray', () => {
    it('should create a deep copy of a flat array', () => {
      const arr = [1, 2, 3]
      const copy = deepCopyArray(arr)
      expect(copy).toEqual(arr)
      expect(copy).not.toBe(arr)
    })

    it('should create a deep copy of nested arrays', () => {
      const arr = [[1, 2], [3, 4]]
      const copy = deepCopyArray(arr)
      expect(copy).toEqual(arr)
      expect(copy[0]).not.toBe(arr[0])
    })

    it('should handle objects in arrays', () => {
      const arr = [{ a: 1 }, { b: 2 }]
      const copy = deepCopyArray(arr)
      expect(copy).toEqual(arr)
      expect(copy[0]).not.toBe(arr[0])
    })

    it('should handle null values in arrays', () => {
      const arr = [null, 1, 'hello']
      const copy = deepCopyArray(arr)
      expect(copy).toEqual(arr)
    })

    it('should handle empty array', () => {
      const copy = deepCopyArray([])
      expect(copy).toEqual([])
    })
  })

  describe('escapeHTML', () => {
    it('should escape ampersands', () => {
      expect(escapeHTML('a & b')).toBe('a &amp; b')
    })

    it('should escape angle brackets', () => {
      expect(escapeHTML('<div>')).toBe('&lt;div&gt;')
    })

    it('should escape quotes', () => {
      expect(escapeHTML('"hello"')).toBe('&quot;hello&quot;')
      expect(escapeHTML("it's")).toBe("it&#39;s")
    })

    it('should escape all special characters together', () => {
      expect(escapeHTML('<a href="url">&</a>')).toBe('&lt;a href=&quot;url&quot;&gt;&amp;&lt;/a&gt;')
    })

    it('should not modify plain text', () => {
      expect(escapeHTML('hello world')).toBe('hello world')
    })

    it('should handle empty string', () => {
      expect(escapeHTML('')).toBe('')
    })
  })

  describe('unescapeHTML', () => {
    it('should unescape &amp;', () => {
      expect(unescapeHTML('a &amp; b')).toBe('a & b')
    })

    it('should unescape &lt; and &gt;', () => {
      expect(unescapeHTML('&lt;div&gt;')).toBe('<div>')
    })

    it('should unescape &quot; and &#39;', () => {
      expect(unescapeHTML('&quot;hello&quot;')).toBe('"hello"')
      expect(unescapeHTML('it&#39;s')).toBe("it's")
    })

    it('should handle text without entities', () => {
      expect(unescapeHTML('hello world')).toBe('hello world')
    })

    it('should handle empty string', () => {
      expect(unescapeHTML('')).toBe('')
    })

    it('should be inverse of escapeHTML for supported characters', () => {
      const original = '<p class="test">Hello & "world"</p>'
      expect(unescapeHTML(escapeHTML(original))).toBe(original)
    })
  })

  describe('escapeInBlockHtml', () => {
    it('should escape style tag delimiters', () => {
      const html = '<style>body { color: red; }</style>'
      const result = escapeInBlockHtml(html)
      expect(result).toBe('&lt;style&gt;body { color: red; }&lt;/style&gt;')
    })

    it('should escape script tag delimiters', () => {
      const html = '<script>alert("hi")</script>'
      const result = escapeInBlockHtml(html)
      expect(result).toBe('&lt;script&gt;alert("hi")&lt;/script&gt;')
    })

    it('should escape title tag delimiters', () => {
      const html = '<title>Hello</title>'
      const result = escapeInBlockHtml(html)
      expect(result).toBe('&lt;title&gt;Hello&lt;/title&gt;')
    })

    it('should not escape other HTML tags', () => {
      const html = '<div>content</div>'
      const result = escapeInBlockHtml(html)
      expect(result).toBe('<div>content</div>')
    })
  })

  describe('wordCount', () => {
    it('should count words in English text', () => {
      const result = wordCount('hello world')
      expect(result.word).toBe(2)
    })

    it('should count paragraphs', () => {
      const result = wordCount('paragraph one\n\nparagraph two\n\nparagraph three')
      expect(result.paragraph).toBe(3)
    })

    it('should count Chinese characters as individual words', () => {
      const result = wordCount('你好世界')
      expect(result.word).toBe(4)
    })

    it('should count mixed English and Chinese', () => {
      const result = wordCount('Hello 世界')
      expect(result.word).toBe(3) // 'Hello' + 2 Chinese chars
    })

    it('should count total characters', () => {
      const text = 'ab cd'
      const result = wordCount(text)
      expect(result.all).toBe(5)
    })

    it('should handle empty string', () => {
      const result = wordCount('')
      expect(result.word).toBe(0)
      expect(result.paragraph).toBe(0)
    })

    it('should count character (non-space chars)', () => {
      const result = wordCount('hello world')
      expect(result.character).toBe(10)
    })
  })

  describe('collectFootnotes', () => {
    it('should collect footnote blocks', () => {
      const blocks = [
        { type: 'figure', functionType: 'footnote', children: [{ text: 'fn1' }] },
        { type: 'paragraph', children: [{ text: 'normal' }] },
        { type: 'figure', functionType: 'footnote', children: [{ text: 'fn2' }] }
      ]
      const result = collectFootnotes(blocks)
      expect(result.size).toBe(2)
      expect(result.get('fn1')).toBe(blocks[0])
      expect(result.get('fn2')).toBe(blocks[2])
    })

    it('should return empty map for no footnotes', () => {
      const blocks = [
        { type: 'paragraph', children: [{ text: 'normal' }] }
      ]
      const result = collectFootnotes(blocks)
      expect(result.size).toBe(0)
    })

    it('should handle empty array', () => {
      const result = collectFootnotes([])
      expect(result.size).toBe(0)
    })

    it('should ignore figure blocks without footnote functionType', () => {
      const blocks = [
        { type: 'figure', functionType: 'image', children: [{ text: 'img1' }] }
      ]
      const result = collectFootnotes(blocks)
      expect(result.size).toBe(0)
    })
  })

  describe('deepClone', () => {
    it('should deep clone an object', () => {
      const obj = { a: 1, b: { c: 2 } }
      const clone = deepClone(obj)
      expect(clone).toEqual(obj)
      expect(clone).not.toBe(obj)
      expect(clone.b).not.toBe(obj.b)
    })

    it('should deep clone an array', () => {
      const arr = [1, [2, 3], { a: 4 }]
      const clone = deepClone(arr)
      expect(clone).toEqual(arr)
      expect(clone).not.toBe(arr)
    })

    it('should handle null values', () => {
      const obj = { a: null }
      const clone = deepClone(obj)
      expect(clone).toEqual(obj)
    })

    it('should handle nested structures', () => {
      const obj = { a: { b: { c: { d: [1, 2, 3] } } } }
      const clone = deepClone(obj)
      expect(clone).toEqual(obj)
      clone.a.b.c.d[0] = 99
      expect(obj.a.b.c.d[0]).toBe(1)
    })
  })
})
