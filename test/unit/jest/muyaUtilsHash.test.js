import { genUpper2LowerKeyHash, generateKeyHash } from '../../../src/muya/lib/utils/hash'

describe('muya/lib/utils/hash', () => {
  describe('genUpper2LowerKeyHash', () => {
    it('should convert keys to lowercase values', () => {
      const result = genUpper2LowerKeyHash(['FOO', 'BAR'])
      expect(result).toEqual({ FOO: 'foo', BAR: 'bar' })
    })

    it('should replace underscores with hyphens in values', () => {
      const result = genUpper2LowerKeyHash(['HELLO_WORLD', 'FOO_BAR_BAZ'])
      expect(result).toEqual({
        HELLO_WORLD: 'hello-world',
        FOO_BAR_BAZ: 'foo-bar-baz'
      })
    })

    it('should handle already lowercase keys', () => {
      const result = genUpper2LowerKeyHash(['hello', 'world'])
      expect(result).toEqual({ hello: 'hello', world: 'world' })
    })

    it('should handle empty array', () => {
      const result = genUpper2LowerKeyHash([])
      expect(result).toEqual({})
    })

    it('should handle mixed case with underscores', () => {
      const result = genUpper2LowerKeyHash(['My_Key', 'ANOTHER_KEY'])
      expect(result).toEqual({
        My_Key: 'my-key',
        ANOTHER_KEY: 'another-key'
      })
    })

    it('should handle single character keys', () => {
      const result = genUpper2LowerKeyHash(['A', 'B'])
      expect(result).toEqual({ A: 'a', B: 'b' })
    })
  })

  describe('generateKeyHash', () => {
    it('should map keys to themselves', () => {
      const result = generateKeyHash(['foo', 'bar', 'baz'])
      expect(result).toEqual({ foo: 'foo', bar: 'bar', baz: 'baz' })
    })

    it('should handle empty array', () => {
      const result = generateKeyHash([])
      expect(result).toEqual({})
    })

    it('should preserve case', () => {
      const result = generateKeyHash(['Hello', 'WORLD'])
      expect(result).toEqual({ Hello: 'Hello', WORLD: 'WORLD' })
    })

    it('should handle single element array', () => {
      const result = generateKeyHash(['only'])
      expect(result).toEqual({ only: 'only' })
    })
  })
})
