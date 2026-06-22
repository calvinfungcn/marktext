import { ENCODING_NAME_MAP, getEncodingName } from 'common/encoding'

describe('common/encoding', () => {
  describe('ENCODING_NAME_MAP', () => {
    it('should be a frozen object', () => {
      expect(Object.isFrozen(ENCODING_NAME_MAP)).toBe(true)
    })

    it('should contain utf8 mapping', () => {
      expect(ENCODING_NAME_MAP.utf8).toBe('UTF-8')
    })

    it('should contain utf16be mapping', () => {
      expect(ENCODING_NAME_MAP.utf16be).toBe('UTF-16 BE')
    })

    it('should contain utf16le mapping', () => {
      expect(ENCODING_NAME_MAP.utf16le).toBe('UTF-16 LE')
    })

    it('should contain cjk encodings', () => {
      expect(ENCODING_NAME_MAP.gb2312).toBe('Simplified Chinese (GB2312)')
      expect(ENCODING_NAME_MAP.big5).toBe('Traditional Chinese (Big5)')
      expect(ENCODING_NAME_MAP.shiftjis).toBe('Japanese (Shift JIS)')
      expect(ENCODING_NAME_MAP.euckr).toBe('Korean (EUC-KR)')
    })
  })

  describe('getEncodingName', () => {
    it('should return the mapped name for known encodings', () => {
      expect(getEncodingName({ encoding: 'utf8', isBom: false })).toBe('UTF-8')
    })

    it('should append "with BOM" when isBom is true', () => {
      expect(getEncodingName({ encoding: 'utf8', isBom: true })).toBe('UTF-8 with BOM')
    })

    it('should return raw encoding name for unknown encodings', () => {
      expect(getEncodingName({ encoding: 'unknown-enc', isBom: false })).toBe('unknown-enc')
    })

    it('should append "with BOM" to unknown encodings as well', () => {
      expect(getEncodingName({ encoding: 'custom', isBom: true })).toBe('custom with BOM')
    })

    it('should handle ascii encoding', () => {
      expect(getEncodingName({ encoding: 'ascii', isBom: false })).toBe('Western (ISO 8859-1)')
    })

    it('should handle cyrillic encodings', () => {
      expect(getEncodingName({ encoding: 'koi8r', isBom: false })).toBe('Cyrillic (KOI8-R)')
      expect(getEncodingName({ encoding: 'koi8u', isBom: false })).toBe('Cyrillic (KOI8-U)')
    })
  })
})
