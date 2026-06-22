import EnvPaths from 'common/envPaths'
import path from 'path'

describe('common/envPaths', () => {
  describe('constructor', () => {
    it('should throw if userDataPath is not provided', () => {
      expect(() => new EnvPaths()).toThrow('"userDataPath" is not set.')
      expect(() => new EnvPaths('')).toThrow('"userDataPath" is not set.')
      expect(() => new EnvPaths(null)).toThrow('"userDataPath" is not set.')
    })

    it('should create instance with valid userDataPath', () => {
      const paths = new EnvPaths('/home/user/.marktext')
      expect(paths).toBeDefined()
    })
  })

  describe('getters', () => {
    let paths

    beforeEach(() => {
      paths = new EnvPaths('/home/user/.marktext')
    })

    it('should return electronUserDataPath', () => {
      expect(paths.electronUserDataPath).toBe('/home/user/.marktext')
    })

    it('should return userDataPath', () => {
      expect(paths.userDataPath).toBe('/home/user/.marktext')
    })

    it('should return logPath with year and month', () => {
      const logPath = paths.logPath
      expect(logPath).toContain('/home/user/.marktext/logs/')
      // Should contain a numeric date component
      expect(logPath).toMatch(/logs\/\d+$/)
    })

    it('should return preferencesPath', () => {
      expect(paths.preferencesPath).toBe('/home/user/.marktext')
    })

    it('should return dataCenterPath', () => {
      expect(paths.dataCenterPath).toBe('/home/user/.marktext')
    })

    it('should return preferencesFilePath', () => {
      expect(paths.preferencesFilePath).toBe(
        path.join('/home/user/.marktext', 'preference.json')
      )
    })
  })

  describe('different userDataPath values', () => {
    it('should handle Windows-style paths', () => {
      const paths = new EnvPaths('C:\\Users\\user\\AppData\\marktext')
      expect(paths.userDataPath).toBe('C:\\Users\\user\\AppData\\marktext')
      expect(paths.preferencesFilePath).toBe(
        path.join('C:\\Users\\user\\AppData\\marktext', 'preference.json')
      )
    })

    it('should handle paths with trailing separator', () => {
      const paths = new EnvPaths('/home/user/.marktext/')
      expect(paths.userDataPath).toBe('/home/user/.marktext/')
    })
  })
})
