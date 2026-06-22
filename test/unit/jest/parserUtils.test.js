import { PUNCTUATION_REG, WHITELIST_ATTRIBUTES, parseSrcAndTitle, lowerPriority } from '../../../src/muya/lib/parser/utils'

describe('muya/lib/parser/utils', () => {
  describe('PUNCTUATION_REG', () => {
    it('should match ASCII punctuation characters', () => {
      const punctuations = ['!', '"', '#', '$', '%', '&', "'", '(', ')', '*', '+', ',', '-', '.', '/', ':', ';', '<', '=', '>', '?', '@', '[', ']', '^', '_', '`', '{', '|', '}', '~']
      punctuations.forEach(ch => {
        expect(PUNCTUATION_REG.test(ch)).toBe(true)
      })
    })

    it('should match Unicode punctuation characters', () => {
      expect(PUNCTUATION_REG.test('\u2014')).toBe(true) // em-dash
      expect(PUNCTUATION_REG.test('\u2018')).toBe(true) // left single quote
      expect(PUNCTUATION_REG.test('\u201C')).toBe(true) // left double quote
    })

    it('should not match alphanumeric characters', () => {
      expect(PUNCTUATION_REG.test('a')).toBe(false)
      expect(PUNCTUATION_REG.test('Z')).toBe(false)
      expect(PUNCTUATION_REG.test('0')).toBe(false)
      expect(PUNCTUATION_REG.test('9')).toBe(false)
    })

    it('should not match spaces', () => {
      expect(PUNCTUATION_REG.test(' ')).toBe(false)
    })
  })

  describe('WHITELIST_ATTRIBUTES', () => {
    it('should be a frozen array', () => {
      expect(Object.isFrozen(WHITELIST_ATTRIBUTES)).toBe(true)
    })

    it('should contain common HTML attributes', () => {
      expect(WHITELIST_ATTRIBUTES).toContain('class')
      expect(WHITELIST_ATTRIBUTES).toContain('id')
      expect(WHITELIST_ATTRIBUTES).toContain('href')
      expect(WHITELIST_ATTRIBUTES).toContain('src')
      expect(WHITELIST_ATTRIBUTES).toContain('alt')
      expect(WHITELIST_ATTRIBUTES).toContain('title')
      expect(WHITELIST_ATTRIBUTES).toContain('style')
      expect(WHITELIST_ATTRIBUTES).toContain('width')
      expect(WHITELIST_ATTRIBUTES).toContain('height')
    })

    it('should not contain dangerous attributes', () => {
      expect(WHITELIST_ATTRIBUTES).not.toContain('onclick')
      expect(WHITELIST_ATTRIBUTES).not.toContain('onload')
      expect(WHITELIST_ATTRIBUTES).not.toContain('onerror')
    })

    it('should contain data-align for images', () => {
      expect(WHITELIST_ATTRIBUTES).toContain('data-align')
    })
  })

  describe('parseSrcAndTitle', () => {
    it('should parse src-only input', () => {
      const result = parseSrcAndTitle('https://example.com/image.png')
      expect(result).toEqual({
        src: 'https://example.com/image.png',
        title: ''
      })
    })

    it('should parse src with double-quoted title', () => {
      const result = parseSrcAndTitle('https://example.com/img.png "My Title"')
      expect(result).toEqual({
        src: 'https://example.com/img.png',
        title: 'My Title'
      })
    })

    it('should parse src with single-quoted title', () => {
      const result = parseSrcAndTitle("https://example.com/img.png 'My Title'")
      expect(result).toEqual({
        src: 'https://example.com/img.png',
        title: 'My Title'
      })
    })

    it('should handle empty string', () => {
      const result = parseSrcAndTitle('')
      expect(result).toEqual({ src: '', title: '' })
    })

    it('should handle default parameter', () => {
      const result = parseSrcAndTitle()
      expect(result).toEqual({ src: '', title: '' })
    })

    it('should handle src with spaces but no valid title', () => {
      const result = parseSrcAndTitle('https://example.com/img.png not a title')
      expect(result).toEqual({
        src: 'https://example.com/img.png not a title',
        title: ''
      })
    })

    it('should handle mismatched quotes as no title', () => {
      const result = parseSrcAndTitle('https://example.com/img.png "mixed\'')
      expect(result).toEqual({
        src: 'https://example.com/img.png "mixed\'',
        title: ''
      })
    })

    it('should handle relative paths', () => {
      const result = parseSrcAndTitle('./images/photo.jpg "Photo"')
      expect(result).toEqual({
        src: './images/photo.jpg',
        title: 'Photo'
      })
    })
  })

  describe('lowerPriority', () => {
    it('should return true when no rules match', () => {
      const rules = {}
      expect(lowerPriority('hello world', 5, rules)).toBe(true)
    })

    it('should return true when rules match but dont extend past offset', () => {
      const rules = {
        code: /^`[^`]+`/
      }
      expect(lowerPriority('`a` world', 4, rules)).toBe(true)
    })

    it('should return false when a rule match extends past the offset', () => {
      const rules = {
        code: /^`[^`]+`/
      }
      expect(lowerPriority('`hello world`', 5, rules)).toBe(false)
    })

    it('should handle empty string', () => {
      const rules = { code: /^`[^`]+`/ }
      expect(lowerPriority('', 0, rules)).toBe(true)
    })

    it('should handle multiple rules', () => {
      const rules = {
        code: /^`[^`]+`/,
        link: /^\[[^\]]+\]\([^)]+\)/
      }
      expect(lowerPriority('[link](url) text', 5, rules)).toBe(false)
    })
  })
})
