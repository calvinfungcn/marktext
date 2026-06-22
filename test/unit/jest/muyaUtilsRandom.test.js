import { getUniqueId, getLongUniqueId } from '../../../src/muya/lib/utils/random'

describe('muya/lib/utils/random', () => {
  describe('getUniqueId', () => {
    it('should return a string starting with "ag-"', () => {
      const id = getUniqueId()
      expect(id).toMatch(/^ag-\d+$/)
    })

    it('should return sequential IDs', () => {
      const id1 = getUniqueId()
      const id2 = getUniqueId()
      const num1 = parseInt(id1.replace('ag-', ''))
      const num2 = parseInt(id2.replace('ag-', ''))
      expect(num2).toBe(num1 + 1)
    })

    it('should return unique IDs on each call', () => {
      const ids = new Set()
      for (let i = 0; i < 100; i++) {
        ids.add(getUniqueId())
      }
      expect(ids.size).toBe(100)
    })
  })

  describe('getLongUniqueId', () => {
    it('should return a string containing "ag-" prefix', () => {
      const id = getLongUniqueId()
      expect(id).toMatch(/^ag-\d+-/)
    })

    it('should contain a timestamp component after the second hyphen', () => {
      const id = getLongUniqueId()
      const parts = id.split('-')
      // Format: ag-{num}-{base32timestamp}
      expect(parts.length).toBeGreaterThanOrEqual(3)
      // The timestamp part should be a base32 encoded number
      const timestamp = parts.slice(2).join('-')
      expect(timestamp.length).toBeGreaterThan(0)
    })

    it('should return unique IDs', () => {
      const id1 = getLongUniqueId()
      const id2 = getLongUniqueId()
      expect(id1).not.toBe(id2)
    })
  })
})
