import { hasMarkdownExtension } from '../../../src/muya/lib/utils/markdownFile'

describe('muya/lib/utils/markdownFile', () => {
  describe('hasMarkdownExtension', () => {
    it('should return true for .md extension', () => {
      expect(hasMarkdownExtension('readme.md')).toBe(true)
    })

    it('should return true for .markdown extension', () => {
      expect(hasMarkdownExtension('file.markdown')).toBe(true)
    })

    it('should return true for .mdown extension', () => {
      expect(hasMarkdownExtension('doc.mdown')).toBe(true)
    })

    it('should return true for .mkdn extension', () => {
      expect(hasMarkdownExtension('note.mkdn')).toBe(true)
    })

    it('should return true for .mkd extension', () => {
      expect(hasMarkdownExtension('file.mkd')).toBe(true)
    })

    it('should return true for .mdwn extension', () => {
      expect(hasMarkdownExtension('file.mdwn')).toBe(true)
    })

    it('should return true for .mdtxt extension', () => {
      expect(hasMarkdownExtension('file.mdtxt')).toBe(true)
    })

    it('should return true for .mdtext extension', () => {
      expect(hasMarkdownExtension('file.mdtext')).toBe(true)
    })

    it('should return true for .mdx extension', () => {
      expect(hasMarkdownExtension('component.mdx')).toBe(true)
    })

    it('should return true for .text extension', () => {
      expect(hasMarkdownExtension('notes.text')).toBe(true)
    })

    it('should return true for .txt extension', () => {
      expect(hasMarkdownExtension('notes.txt')).toBe(true)
    })

    it('should be case-insensitive', () => {
      expect(hasMarkdownExtension('README.MD')).toBe(true)
      expect(hasMarkdownExtension('NOTES.TXT')).toBe(true)
      expect(hasMarkdownExtension('Doc.Markdown')).toBe(true)
    })

    it('should handle full file paths', () => {
      expect(hasMarkdownExtension('/home/user/docs/readme.md')).toBe(true)
      expect(hasMarkdownExtension('C:\\Users\\docs\\readme.md')).toBe(true)
    })

    it('should return false for non-markdown extensions', () => {
      expect(hasMarkdownExtension('file.js')).toBe(false)
      expect(hasMarkdownExtension('file.html')).toBe(false)
      expect(hasMarkdownExtension('image.png')).toBe(false)
      expect(hasMarkdownExtension('doc.pdf')).toBe(false)
      expect(hasMarkdownExtension('data.json')).toBe(false)
    })

    it('should return false for empty or null input', () => {
      expect(hasMarkdownExtension('')).toBe(false)
      expect(hasMarkdownExtension(null)).toBe(false)
      expect(hasMarkdownExtension(undefined)).toBe(false)
    })

    it('should return false for non-string input', () => {
      expect(hasMarkdownExtension(123)).toBe(false)
      expect(hasMarkdownExtension([])).toBe(false)
      expect(hasMarkdownExtension({})).toBe(false)
    })

    it('should handle files with multiple dots', () => {
      expect(hasMarkdownExtension('my.file.name.md')).toBe(true)
      expect(hasMarkdownExtension('2023.01.01.notes.txt')).toBe(true)
    })

    it('should not match partial extensions', () => {
      expect(hasMarkdownExtension('file.mdx2')).toBe(false)
      expect(hasMarkdownExtension('file.mds')).toBe(false)
    })
  })
})
