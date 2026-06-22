import COMMANDS from 'common/commands/constants'

describe('common/commands/constants', () => {
  describe('COMMANDS', () => {
    it('should be a frozen object', () => {
      expect(Object.isFrozen(COMMANDS)).toBe(true)
    })

    it('should not be modifiable', () => {
      expect(() => {
        COMMANDS.NEW_COMMAND = 'new.command'
      }).toThrow()
    })

    it('should contain edit commands', () => {
      expect(COMMANDS.EDIT_COPY).toBe('edit.copy')
      expect(COMMANDS.EDIT_CUT).toBe('edit.cut')
      expect(COMMANDS.EDIT_PASTE).toBe('edit.paste')
      expect(COMMANDS.EDIT_UNDO).toBe('edit.undo')
      expect(COMMANDS.EDIT_REDO).toBe('edit.redo')
      expect(COMMANDS.EDIT_SELECT_ALL).toBe('edit.select-all')
      expect(COMMANDS.EDIT_FIND).toBe('edit.find')
      expect(COMMANDS.EDIT_REPLACE).toBe('edit.replace')
    })

    it('should contain file commands', () => {
      expect(COMMANDS.FILE_NEW_FILE).toBe('file.new-window')
      expect(COMMANDS.FILE_NEW_TAB).toBe('file.new-tab')
      expect(COMMANDS.FILE_OPEN_FILE).toBe('file.open-file')
      expect(COMMANDS.FILE_OPEN_FOLDER).toBe('file.open-folder')
      expect(COMMANDS.FILE_SAVE).toBe('file.save')
      expect(COMMANDS.FILE_SAVE_AS).toBe('file.save-as')
      expect(COMMANDS.FILE_CLOSE_TAB).toBe('file.close-tab')
      expect(COMMANDS.FILE_CLOSE_WINDOW).toBe('file.close-window')
      expect(COMMANDS.FILE_QUIT).toBe('file.quit')
    })

    it('should contain format commands', () => {
      expect(COMMANDS.FORMAT_STRONG).toBe('format.strong')
      expect(COMMANDS.FORMAT_EMPHASIS).toBe('format.emphasis')
      expect(COMMANDS.FORMAT_STRIKE).toBe('format.strike')
      expect(COMMANDS.FORMAT_INLINE_CODE).toBe('format.inline-code')
      expect(COMMANDS.FORMAT_HYPERLINK).toBe('format.hyperlink')
      expect(COMMANDS.FORMAT_IMAGE).toBe('format.image')
      expect(COMMANDS.FORMAT_UNDERLINE).toBe('format.underline')
      expect(COMMANDS.FORMAT_HIGHLIGHT).toBe('format.highlight')
    })

    it('should contain paragraph commands', () => {
      expect(COMMANDS.PARAGRAPH_HEADING_1).toBe('paragraph.heading-1')
      expect(COMMANDS.PARAGRAPH_HEADING_6).toBe('paragraph.heading-6')
      expect(COMMANDS.PARAGRAPH_BULLET_LIST).toBe('paragraph.bullet-list')
      expect(COMMANDS.PARAGRAPH_ORDERED_LIST).toBe('paragraph.order-list')
      expect(COMMANDS.PARAGRAPH_TASK_LIST).toBe('paragraph.task-list')
      expect(COMMANDS.PARAGRAPH_CODE_FENCE).toBe('paragraph.code-fence')
      expect(COMMANDS.PARAGRAPH_QUOTE_BLOCK).toBe('paragraph.quote-block')
      expect(COMMANDS.PARAGRAPH_TABLE).toBe('paragraph.table')
    })

    it('should contain view commands', () => {
      expect(COMMANDS.VIEW_SOURCE_CODE_MODE).toBe('view.source-code-mode')
      expect(COMMANDS.VIEW_TYPEWRITER_MODE).toBe('view.typewriter-mode')
      expect(COMMANDS.VIEW_FOCUS_MODE).toBe('view.focus-mode')
      expect(COMMANDS.VIEW_TOGGLE_SIDEBAR).toBe('view.toggle-sidebar')
      expect(COMMANDS.VIEW_TOGGLE_TABBAR).toBe('view.toggle-tabbar')
      expect(COMMANDS.VIEW_TOGGLE_TOC).toBe('view.toggle-toc')
    })

    it('should contain tab commands', () => {
      expect(COMMANDS.TABS_CYCLE_FORWARD).toBe('tabs.cycle-forward')
      expect(COMMANDS.TABS_CYCLE_BACKWARD).toBe('tabs.cycle-backward')
      expect(COMMANDS.TABS_SWITCH_TO_FIRST).toBe('tabs.switch-to-first')
      expect(COMMANDS.TABS_SWITCH_TO_TENTH).toBe('tabs.switch-to-tenth')
    })

    it('should contain window commands', () => {
      expect(COMMANDS.WINDOW_MINIMIZE).toBe('window.minimize')
      expect(COMMANDS.WINDOW_TOGGLE_FULL_SCREEN).toBe('window.toggle-full-screen')
      expect(COMMANDS.WINDOW_ZOOM_IN).toBe('window.zoom-in')
      expect(COMMANDS.WINDOW_ZOOM_OUT).toBe('window.zoom-out')
    })

    it('should have consistent naming pattern (category.action)', () => {
      Object.values(COMMANDS).forEach(cmd => {
        expect(cmd).toMatch(/^[a-z]+\.[a-z][\w-]*$/)
      })
    })

    it('should have unique values', () => {
      const values = Object.values(COMMANDS)
      const uniqueValues = new Set(values)
      expect(uniqueValues.size).toBe(values.length)
    })
  })
})
