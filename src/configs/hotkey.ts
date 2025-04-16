import i18n from '@/i18n'

export const enum KEYS {
  C = 'C',
  X = 'X',
  Z = 'Z',
  Y = 'Y',
  A = 'A',
  G = 'G',
  L = 'L',
  F = 'F',
  D = 'D',
  B = 'B',
  P = 'P',
  O = 'O',
  R = 'R',
  T = 'T',
  MINUS = '-',
  EQUAL = '=',
  DIGIT_0 = '0',
  DELETE = 'DELETE',
  UP = 'ARROWUP',
  DOWN = 'ARROWDOWN',
  LEFT = 'ARROWLEFT',
  RIGHT = 'ARROWRIGHT',
  ENTER = 'ENTER',
  SPACE = ' ',
  TAB = 'TAB',
  BACKSPACE = 'BACKSPACE',
  ESC = 'ESCAPE',
  PAGEUP = 'PAGEUP',
  PAGEDOWN = 'PAGEDOWN',
  F5 = 'F5',
}

interface HotkeyItem {
  type: string
  children: {
    label: string
    value?: string
  }[] 
}

export const HOTKEY_DOC: HotkeyItem[] = [
  {
    type: i18n.global.t('hotkey.common.title'),
    children: [
      { label: i18n.global.t('hotkey.common.cut'), value: 'Ctrl + X' },
      { label: i18n.global.t('hotkey.common.copy'), value: 'Ctrl + C' },
      { label: i18n.global.t('hotkey.common.paste'), value: 'Ctrl + V' },
      { label: i18n.global.t('hotkey.common.pasteAsPlainText'), value: 'Ctrl + Shift + V' },
      { label: i18n.global.t('hotkey.common.quickCopyPaste'), value: 'Ctrl + D' },
      { label: i18n.global.t('hotkey.common.selectAll'), value: 'Ctrl + A' },
      { label: i18n.global.t('hotkey.common.undo'), value: 'Ctrl + Z' },
      { label: i18n.global.t('hotkey.common.redo'), value: 'Ctrl + Y' },
      { label: i18n.global.t('hotkey.common.delete'), value: 'Delete / Backspace' },
      { label: i18n.global.t('hotkey.common.multiSelect'), value: '按住 Ctrl 或 Shift' },
      { label: i18n.global.t('hotkey.common.search'), value: 'Ctrl + F' },
      { label: i18n.global.t('hotkey.common.print'), value: 'Ctrl + P' },
      { label: i18n.global.t('hotkey.common.closePopup'), value: 'ESC' },
    ],
  },
  {
    type: i18n.global.t('hotkey.screen.title'),
    children: [
      { label: i18n.global.t('hotkey.screen.startFromBeginning'), value: 'F5' },
      { label: i18n.global.t('hotkey.screen.startFromCurrent'), value: 'Shift + F5' },
      { label: i18n.global.t('hotkey.screen.prevPage'), value: '↑ / ← / PgUp' },
      { label: i18n.global.t('hotkey.screen.nextPage'), value: '↓ / → / PgDown' },
      { label: i18n.global.t('hotkey.screen.nextPage'), value: 'Enter / Space' },
      { label: i18n.global.t('hotkey.screen.exit'), value: 'ESC' },
    ],
  },
  {
    type: i18n.global.t('hotkey.slide.title'),
    children: [
      { label: i18n.global.t('hotkey.slide.newSlide'), value: 'Enter' },
      { label: i18n.global.t('hotkey.slide.moveCanvas'), value: 'Space + 鼠标拖拽' },
      { label: i18n.global.t('hotkey.slide.zoomCanvas'), value: 'Ctrl + 鼠标滚轮' },
      { label: i18n.global.t('hotkey.slide.zoomIn'), value: 'Ctrl + =' },
      { label: i18n.global.t('hotkey.slide.zoomOut'), value: 'Ctrl + -' },
      { label: i18n.global.t('hotkey.slide.fitToScreen'), value: 'Ctrl + 0' },
      { label: i18n.global.t('hotkey.slide.prevPage'), value: '↑' },
      { label: i18n.global.t('hotkey.slide.nextPage'), value: '↓' },
      { label: i18n.global.t('hotkey.slide.prevPageMouse'), value: '鼠标上滚 / PgUp' },
      { label: i18n.global.t('hotkey.slide.nextPageMouse'), value: '鼠标下滚 / PgDown' },
      { label: i18n.global.t('hotkey.slide.quickCreateText'), value: '双击空白处 / T' },
      { label: i18n.global.t('hotkey.slide.quickCreateRect'), value: 'R' },
      { label: i18n.global.t('hotkey.slide.quickCreateCircle'), value: 'O' },
      { label: i18n.global.t('hotkey.slide.quickCreateLine'), value: 'L' },
      { label: i18n.global.t('hotkey.slide.exitDrawing'), value: '鼠标右键' },
    ],
  },
  {
    type: i18n.global.t('hotkey.element.title'),
    children: [
      { label: i18n.global.t('hotkey.element.move'), value: '↑ / ← / ↓ / →' },
      { label: i18n.global.t('hotkey.element.lock'), value: 'Ctrl + L' },
      { label: i18n.global.t('hotkey.element.group'), value: 'Ctrl + G' },
      { label: i18n.global.t('hotkey.element.ungroup'), value: 'Ctrl + Shift + G' },
      { label: i18n.global.t('hotkey.element.bringToFront'), value: 'Alt + F' },
      { label: i18n.global.t('hotkey.element.sendToBack'), value: 'Alt + B' },
      { label: i18n.global.t('hotkey.element.lockAspectRatio'), value: '按住 Ctrl 或 Shift' },
      { label: i18n.global.t('hotkey.element.createLine'), value: '按住 Ctrl 或 Shift' },
      { label: i18n.global.t('hotkey.element.switchFocus'), value: 'Tab' },
      { label: i18n.global.t('hotkey.element.confirmImageCrop'), value: 'Enter' },
      { label: i18n.global.t('hotkey.element.completeShape'), value: 'Enter' },
    ],
  },
  {
    type: i18n.global.t('hotkey.table.title'),
    children: [
      { label: i18n.global.t('hotkey.table.nextCell'), value: 'Tab' },
      { label: i18n.global.t('hotkey.table.moveCell'), value: '↑ / ← / ↓ / →' },
      { label: i18n.global.t('hotkey.table.insertRowAbove'), value: 'Ctrl + ↑' },
      { label: i18n.global.t('hotkey.table.insertRowBelow'), value: 'Ctrl + ↓' },
      { label: i18n.global.t('hotkey.table.insertColumnLeft'), value: 'Ctrl + ←' },
      { label: i18n.global.t('hotkey.table.insertColumnRight'), value: 'Ctrl + →' },
    ],
  },
  {
    type: i18n.global.t('hotkey.chart.title'),
    children: [
      { label: i18n.global.t('hotkey.chart.nextRow'), value: 'Enter' },
    ],
  },
  {
    type: i18n.global.t('hotkey.text.title'),
    children: [
      { label: i18n.global.t('hotkey.text.bold'), value: 'Ctrl + B' },
      { label: i18n.global.t('hotkey.text.italic'), value: 'Ctrl + I' },
      { label: i18n.global.t('hotkey.text.underline'), value: 'Ctrl + U' },
      { label: i18n.global.t('hotkey.text.inlineCode'), value: 'Ctrl + E' },
      { label: i18n.global.t('hotkey.text.superscript'), value: 'Ctrl + ;' },
      { label: i18n.global.t('hotkey.text.subscript'), value: `Ctrl + '` },
      { label: i18n.global.t('hotkey.text.selectParagraph'), value: `ESC` },
    ],
  },
  {
    type: i18n.global.t('hotkey.other.title'),
    children: [
      { label: i18n.global.t('hotkey.other.addImageClipboard') },
      { label: i18n.global.t('hotkey.other.addImageDrag') },
      { label: i18n.global.t('hotkey.other.addImageSVG') },
      { label: i18n.global.t('hotkey.other.addImagePexels') },
      { label: i18n.global.t('hotkey.other.addTextClipboard') },
      { label: i18n.global.t('hotkey.other.addTextDrag') },
      { label: i18n.global.t('hotkey.other.textMarkdown') },
    ],
  },
]