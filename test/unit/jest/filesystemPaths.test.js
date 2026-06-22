import {
  MARKDOWN_EXTENSIONS,
  MARKDOWN_INCLUSIONS,
  IMAGE_EXTENSIONS,
  hasMarkdownExtension,
  isChildOfDirectory
} from 'common/filesystem/paths'

describe('common/filesystem/paths', () => {
  describe('MARKDOWN_EXTENSIONS', () => {
    it('should be a frozen array', () => {
      expect(Object.isFrozen(MARKDOWN_EXTENSIONS)).toBe(true)
    })

    it('should contain common markdown extensions', () => {
      expect(MARKDOWN_EXTENSIONS).toContain('md')
      expect(MARKDOWN_EXTENSIONS).toContain('markdown')
      expect(MARKDOWN_EXTENSIONS).toContain('mdown')
      expect(MARKDOWN_EXTENSIONS).toContain('mdx')
      expect(MARKDOWN_EXTENSIONS).toContain('txt')
    })

    it('should contain all expected extensions', () => {
      expect(MARKDOWN_EXTENSIONS).toHaveLength(11)
    })
  })

  describe('MARKDOWN_INCLUSIONS', () => {
    it('should be a frozen array', () => {
      expect(Object.isFrozen(MARKDOWN_INCLUSIONS)).toBe(true)
    })

    it('should map extensions to glob patterns', () => {
      expect(MARKDOWN_INCLUSIONS).toContain('*.md')
      expect(MARKDOWN_INCLUSIONS).toContain('*.markdown')
      expect(MARKDOWN_INCLUSIONS).toContain('*.txt')
    })

    it('should have same length as MARKDOWN_EXTENSIONS', () => {
      expect(MARKDOWN_INCLUSIONS).toHaveLength(MARKDOWN_EXTENSIONS.length)
    })
  })

  describe('IMAGE_EXTENSIONS', () => {
    it('should be a frozen array', () => {
      expect(Object.isFrozen(IMAGE_EXTENSIONS)).toBe(true)
    })

    it('should contain common image extensions', () => {
      expect(IMAGE_EXTENSIONS).toContain('jpeg')
      expect(IMAGE_EXTENSIONS).toContain('jpg')
      expect(IMAGE_EXTENSIONS).toContain('png')
      expect(IMAGE_EXTENSIONS).toContain('gif')
      expect(IMAGE_EXTENSIONS).toContain('svg')
      expect(IMAGE_EXTENSIONS).toContain('webp')
    })
  })

  describe('hasMarkdownExtension', () => {
    it('should return true for .md files', () => {
      expect(hasMarkdownExtension('file.md')).toBe(true)
    })

    it('should return true for .markdown files', () => {
      expect(hasMarkdownExtension('file.markdown')).toBe(true)
    })

    it('should return true for .txt files', () => {
      expect(hasMarkdownExtension('notes.txt')).toBe(true)
    })

    it('should return true for .mdx files', () => {
      expect(hasMarkdownExtension('component.mdx')).toBe(true)
    })

    it('should be case-insensitive', () => {
      expect(hasMarkdownExtension('FILE.MD')).toBe(true)
      expect(hasMarkdownExtension('README.Markdown')).toBe(true)
    })

    it('should return true for full paths', () => {
      expect(hasMarkdownExtension('/path/to/file.md')).toBe(true)
      expect(hasMarkdownExtension('C:\\docs\\readme.txt')).toBe(true)
    })

    it('should return false for non-markdown extensions', () => {
      expect(hasMarkdownExtension('file.js')).toBe(false)
      expect(hasMarkdownExtension('image.png')).toBe(false)
      expect(hasMarkdownExtension('doc.pdf')).toBe(false)
    })

    it('should return false for empty/null/undefined input', () => {
      expect(hasMarkdownExtension('')).toBe(false)
      expect(hasMarkdownExtension(null)).toBe(false)
      expect(hasMarkdownExtension(undefined)).toBe(false)
    })

    it('should return false for non-string input', () => {
      expect(hasMarkdownExtension(123)).toBe(false)
      expect(hasMarkdownExtension({})).toBe(false)
    })

    it('should handle files with multiple dots', () => {
      expect(hasMarkdownExtension('my.file.name.md')).toBe(true)
      expect(hasMarkdownExtension('archive.tar.gz')).toBe(false)
    })
  })

  describe('isChildOfDirectory', () => {
    it('should return true for direct child', () => {
      expect(isChildOfDirectory('/parent', '/parent/child')).toBe(true)
    })

    it('should return true for nested child', () => {
      expect(isChildOfDirectory('/parent', '/parent/sub/child')).toBe(true)
    })

    it('should return falsy for same path', () => {
      expect(isChildOfDirectory('/parent', '/parent')).toBeFalsy()
    })

    it('should return false for parent path', () => {
      expect(isChildOfDirectory('/parent/child', '/parent')).toBe(false)
    })

    it('should return false for sibling path', () => {
      expect(isChildOfDirectory('/parent/a', '/parent/b')).toBe(false)
    })

    it('should return false for null/empty inputs', () => {
      expect(isChildOfDirectory('', '/parent/child')).toBe(false)
      expect(isChildOfDirectory('/parent', '')).toBe(false)
      expect(isChildOfDirectory(null, '/parent/child')).toBe(false)
      expect(isChildOfDirectory('/parent', null)).toBe(false)
    })

    it('should handle paths without leading slash', () => {
      expect(isChildOfDirectory('parent', 'parent/child')).toBe(true)
    })
  })
})
