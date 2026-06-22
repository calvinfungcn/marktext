// Mock dompurify before imports
jest.mock('../../../src/muya/lib/utils/dompurify', () => ({
  __esModule: true,
  default: (html) => html,
  isValidAttribute: (tag, attr, value) => {
    // Simple mock that validates basic URLs
    if (tag === 'a' && attr === 'href') {
      if (!value) return false
      // Reject javascript: protocol
      if (/^javascript:/i.test(value)) return false
      // Accept http/https
      if (/^https?:\/\//.test(value)) return true
      // Accept relative paths
      if (/^[./]/.test(value)) return true
      // Accept file protocol
      if (/^file:\/\//.test(value)) return true
      // Accept UNC paths
      if (/^\\\\/.test(value)) return true
      return false
    }
    return true
  }
}))

jest.mock('../../../src/muya/lib/config', () => ({
  isWin: false
}))

jest.mock('../../../src/muya/lib/utils/markdownFile', () => ({
  hasMarkdownExtension: (filename) => {
    if (!filename || typeof filename !== 'string') return false
    const extensions = ['md', 'markdown', 'mdown', 'mkdn', 'mkd', 'mdwn', 'mdtxt', 'mdtext', 'mdx', 'text', 'txt']
    return extensions.some(ext => filename.toLowerCase().endsWith('.' + ext))
  }
}))

import { sanitizeHyperlink } from '../../../src/muya/lib/utils/url'

describe('muya/lib/utils/url', () => {
  describe('sanitizeHyperlink', () => {
    it('should return valid http URLs unchanged', () => {
      expect(sanitizeHyperlink('https://example.com')).toBe('https://example.com')
      expect(sanitizeHyperlink('http://example.com/path')).toBe('http://example.com/path')
    })

    it('should return valid relative paths', () => {
      expect(sanitizeHyperlink('./file.md')).toBe('./file.md')
      expect(sanitizeHyperlink('./docs/readme.md')).toBe('./docs/readme.md')
    })

    it('should return empty string for null or undefined', () => {
      expect(sanitizeHyperlink(null)).toBe('')
      expect(sanitizeHyperlink(undefined)).toBe('')
    })

    it('should return empty string for empty string', () => {
      expect(sanitizeHyperlink('')).toBe('')
    })

    it('should return empty string for non-string inputs', () => {
      expect(sanitizeHyperlink(123)).toBe('')
      expect(sanitizeHyperlink({})).toBe('')
    })

    it('should reject javascript: protocol URLs', () => {
      expect(sanitizeHyperlink('javascript:alert(1)')).toBe('')
    })

    it('should accept file:// protocol URLs', () => {
      expect(sanitizeHyperlink('file:///path/to/file.md')).toBe('file:///path/to/file.md')
    })
  })
})
