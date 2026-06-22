import { isEqualAccelerator } from 'common/keybinding'

describe('common/keybinding', () => {
  describe('isEqualAccelerator', () => {
    describe('simple key matching', () => {
      it('should match identical single keys', () => {
        expect(isEqualAccelerator('A', 'A')).toBe(true)
        expect(isEqualAccelerator('F1', 'F1')).toBe(true)
        expect(isEqualAccelerator('Tab', 'Tab')).toBe(true)
      })

      it('should be case-insensitive for single keys', () => {
        expect(isEqualAccelerator('a', 'A')).toBe(true)
        expect(isEqualAccelerator('tab', 'Tab')).toBe(true)
      })

      it('should not match different single keys', () => {
        expect(isEqualAccelerator('A', 'B')).toBe(false)
        expect(isEqualAccelerator('F1', 'F2')).toBe(false)
      })
    })

    describe('modifier + key matching', () => {
      it('should match same modifier+key in different order', () => {
        expect(isEqualAccelerator('Ctrl+A', 'A+Ctrl')).toBe(true)
      })

      it('should match case-insensitively', () => {
        expect(isEqualAccelerator('ctrl+a', 'Ctrl+A')).toBe(true)
      })

      it('should match multiple modifiers in any order', () => {
        expect(isEqualAccelerator('Ctrl+Shift+A', 'Shift+Ctrl+A')).toBe(true)
        expect(isEqualAccelerator('Ctrl+Alt+Delete', 'Alt+Ctrl+Delete')).toBe(true)
      })

      it('should not match different number of modifiers', () => {
        expect(isEqualAccelerator('Ctrl+A', 'Ctrl+Shift+A')).toBe(false)
      })

      it('should not match different keys with same modifiers', () => {
        expect(isEqualAccelerator('Ctrl+A', 'Ctrl+B')).toBe(false)
      })
    })

    describe('modifier normalization', () => {
      it('should normalize Control to Ctrl', () => {
        expect(isEqualAccelerator('Control+A', 'Ctrl+A')).toBe(true)
      })

      it('should normalize Option to Alt', () => {
        expect(isEqualAccelerator('Option+A', 'Alt+A')).toBe(true)
      })

      it('should normalize Command to Cmd', () => {
        expect(isEqualAccelerator('Command+A', 'Cmd+A')).toBe(true)
      })

      it('should normalize Meta to Cmd', () => {
        expect(isEqualAccelerator('Meta+A', 'Cmd+A')).toBe(true)
      })
    })

    describe('invalid accelerators', () => {
      it('should return false for empty strings', () => {
        expect(isEqualAccelerator('', 'Ctrl+A')).toBe(false)
        expect(isEqualAccelerator('Ctrl+A', '')).toBe(false)
      })

      it('should return false for trailing plus', () => {
        expect(isEqualAccelerator('Ctrl+', 'Ctrl+A')).toBe(false)
      })
    })
  })
})
