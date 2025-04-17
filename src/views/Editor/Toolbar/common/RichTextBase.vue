<template>
  <div class="rich-text-base">
    <el-tooltip :content="$t('editor.text.font.search')" placement="top">
      <el-input
        v-model="fontSearch"
        :placeholder="$t('editor.text.font.search')"
        size="small"
        clearable
      />
    </el-tooltip>

    <el-tooltip :content="$t('editor.text.size.search')" placement="top">
      <el-input
        v-model="sizeSearch"
        :placeholder="$t('editor.text.size.search')"
        size="small"
        clearable
      />
    </el-tooltip>

    <el-tooltip :content="$t('editor.text.color')" placement="top">
      <el-color-picker v-model="color" size="small" />
    </el-tooltip>

    <el-tooltip :content="$t('editor.text.highlight')" placement="top">
      <el-color-picker v-model="highlight" size="small" />
    </el-tooltip>

    <el-tooltip :content="$t('editor.text.bold')" placement="top">
      <el-button
        :type="isBold ? 'primary' : 'default'"
        size="small"
        @click="toggleBold"
      >
        <i class="el-icon-bold" />
      </el-button>
    </el-tooltip>

    <el-tooltip :content="$t('editor.text.italic')" placement="top">
      <el-button
        :type="isItalic ? 'primary' : 'default'"
        size="small"
        @click="toggleItalic"
      >
        <i class="el-icon-italic" />
      </el-button>
    </el-tooltip>

    <el-tooltip :content="$t('editor.text.underline')" placement="top">
      <el-button
        :type="isUnderline ? 'primary' : 'default'"
        size="small"
        @click="toggleUnderline"
      >
        <i class="el-icon-underline" />
      </el-button>
    </el-tooltip>

    <el-tooltip :content="$t('editor.text.strikethrough')" placement="top">
      <el-button
        :type="isStrikethrough ? 'primary' : 'default'"
        size="small"
        @click="toggleStrikethrough"
      >
        <i class="el-icon-strikethrough" />
      </el-button>
    </el-tooltip>

    <el-tooltip :content="$t('editor.text.superscript')" placement="top">
      <el-button
        :type="isSuperscript ? 'primary' : 'default'"
        size="small"
        @click="toggleSuperscript"
      >
        <i class="el-icon-superscript" />
      </el-button>
    </el-tooltip>

    <el-tooltip :content="$t('editor.text.subscript')" placement="top">
      <el-button
        :type="isSubscript ? 'primary' : 'default'"
        size="small"
        @click="toggleSubscript"
      >
        <i class="el-icon-subscript" />
      </el-button>
    </el-tooltip>

    <el-tooltip :content="$t('editor.text.code')" placement="top">
      <el-button
        :type="isCode ? 'primary' : 'default'"
        size="small"
        @click="toggleCode"
      >
        <i class="el-icon-code" />
      </el-button>
    </el-tooltip>

    <el-tooltip :content="$t('editor.text.quote')" placement="top">
      <el-button
        :type="isQuote ? 'primary' : 'default'"
        size="small"
        @click="toggleQuote"
      >
        <i class="el-icon-quote" />
      </el-button>
    </el-tooltip>

    <el-tooltip :content="$t('editor.text.clear')" placement="top">
      <el-button size="small" @click="clearFormat">
        <i class="el-icon-format-clear" />
      </el-button>
    </el-tooltip>

    <el-tooltip :content="$t('editor.text.formatPainter')" placement="top">
      <el-button
        :type="isFormatPainterActive ? 'primary' : 'default'"
        size="small"
        @click="toggleFormatPainter"
        @dblclick="activateFormatPainter"
      >
        <i class="el-icon-format-painter" />
      </el-button>
    </el-tooltip>

    <el-tooltip :content="$t('editor.text.link.title')" placement="top">
      <el-button
        :type="hasLink ? 'primary' : 'default'"
        size="small"
        @click="toggleLink"
      >
        <i class="el-icon-link" />
      </el-button>
    </el-tooltip>

    <el-tooltip :content="$t('editor.text.align.left')" placement="top">
      <el-button
        :type="isLeftAligned ? 'primary' : 'default'"
        size="small"
        @click="alignLeft"
      >
        <i class="el-icon-align-left" />
      </el-button>
    </el-tooltip>

    <el-tooltip :content="$t('editor.text.align.center')" placement="top">
      <el-button
        :type="isCenterAligned ? 'primary' : 'default'"
        size="small"
        @click="alignCenter"
      >
        <i class="el-icon-align-center" />
      </el-button>
    </el-tooltip>

    <el-tooltip :content="$t('editor.text.align.right')" placement="top">
      <el-button
        :type="isRightAligned ? 'primary' : 'default'"
        size="small"
        @click="alignRight"
      >
        <i class="el-icon-align-right" />
      </el-button>
    </el-tooltip>

    <el-tooltip :content="$t('editor.text.align.justify')" placement="top">
      <el-button
        :type="isJustified ? 'primary' : 'default'"
        size="small"
        @click="alignJustify"
      >
        <i class="el-icon-align-justify" />
      </el-button>
    </el-tooltip>

    <el-tooltip :content="$t('editor.text.list.bullet')" placement="top">
      <el-button
        :type="isBulletList ? 'primary' : 'default'"
        size="small"
        @click="toggleBulletList"
      >
        <i class="el-icon-bullet-list" />
      </el-button>
    </el-tooltip>

    <el-tooltip :content="$t('editor.text.list.ordered')" placement="top">
      <el-button
        :type="isOrderedList ? 'primary' : 'default'"
        size="small"
        @click="toggleOrderedList"
      >
        <i class="el-icon-ordered-list" />
      </el-button>
    </el-tooltip>

    <el-tooltip :content="$t('editor.text.indent.increase')" placement="top">
      <el-button size="small" @click="increaseIndent">
        <i class="el-icon-indent-increase" />
      </el-button>
    </el-tooltip>

    <el-tooltip :content="$t('editor.text.indent.decrease')" placement="top">
      <el-button size="small" @click="decreaseIndent">
        <i class="el-icon-indent-decrease" />
      </el-button>
    </el-tooltip>

    <el-tooltip :content="$t('editor.text.indent.firstLine.increase')" placement="top">
      <el-button size="small" @click="increaseFirstLineIndent">
        <i class="el-icon-first-line-indent-increase" />
      </el-button>
    </el-tooltip>

    <el-tooltip :content="$t('editor.text.indent.firstLine.decrease')" placement="top">
      <el-button size="small" @click="decreaseFirstLineIndent">
        <i class="el-icon-first-line-indent-decrease" />
      </el-button>
    </el-tooltip>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useMainStore } from '@/store'
import emitter, { EmitterEvents } from '@/utils/emitter'
import { FONTS } from '@/configs/font'
import useTextFormatPainter from '@/hooks/useTextFormatPainter'
import message from '@/utils/message'

import TextColorButton from '@/components/TextColorButton.vue'
import CheckboxButton from '@/components/CheckboxButton.vue'
import ColorPicker from '@/components/ColorPicker/index.vue'
import Input from '@/components/Input.vue'
import Button from '@/components/Button.vue'
import ButtonGroup from '@/components/ButtonGroup.vue'
import Select from '@/components/Select.vue'
import SelectGroup from '@/components/SelectGroup.vue'
import Divider from '@/components/Divider.vue'
import Popover from '@/components/Popover.vue'
import RadioButton from '@/components/RadioButton.vue'
import RadioGroup from '@/components/RadioGroup.vue'
import PopoverMenuItem from '@/components/PopoverMenuItem.vue'

const { richTextAttrs, textFormatPainter } = storeToRefs(useMainStore())

const { toggleTextFormatPainter } = useTextFormatPainter()

const fontSizeOptions = [
  '12px', '14px', '16px', '18px', '20px', '22px', '24px', '28px', '32px',
  '36px', '40px', '44px', '48px', '54px', '60px', '66px', '72px', '76px',
  '80px', '88px', '96px', '104px', '112px', '120px',
]

const emitRichTextCommand = (command: string, value?: string) => {
  emitter.emit(EmitterEvents.RICH_TEXT_COMMAND, { action: { command, value } })
}

const bulletListPanelVisible = ref(false)
const orderedListPanelVisible = ref(false)
const indentLeftPanelVisible = ref(false)
const indentRightPanelVisible = ref(false)

const bulletListStyleTypeOption = ref(['disc', 'circle', 'square'])
const orderedListStyleTypeOption = ref(['decimal', 'lower-roman', 'upper-roman', 'lower-alpha', 'upper-alpha', 'lower-greek'])

const link = ref('')
const linkPopoverVisible = ref(false)

watch(richTextAttrs, () => linkPopoverVisible.value = false)

const openLinkPopover = () => {
  link.value = richTextAttrs.value.link
}
const updateLink = (link?: string) => {
  const linkRegExp = /^(https?):\/\/[\w\-]+(\.[\w\-]+)+([\w\-.,@?^=%&:\/~+#]*[\w\-@?^=%&\/~+#])?$/
  if (!link || !linkRegExp.test(link)) return message.error('不是正确的网页链接地址')

  emitRichTextCommand('link', link)
  linkPopoverVisible.value = false
}

const removeLink = () => {
  emitRichTextCommand('link')
  linkPopoverVisible.value = false
}

const fontSearch = ref('')
const sizeSearch = ref('')
const color = ref('')
const highlight = ref('')
const isBold = ref(false)
const isItalic = ref(false)
const isUnderline = ref(false)
const isStrikethrough = ref(false)
const isSuperscript = ref(false)
const isSubscript = ref(false)
const isCode = ref(false)
const isQuote = ref(false)
const isFormatPainterActive = ref(false)
const hasLink = ref(false)
const isLeftAligned = ref(false)
const isCenterAligned = ref(false)
const isRightAligned = ref(false)
const isJustified = ref(false)
const isBulletList = ref(false)
const isOrderedList = ref(false)

const toggleBold = () => {
  isBold.value = !isBold.value
}

const toggleItalic = () => {
  isItalic.value = !isItalic.value
}

const toggleUnderline = () => {
  isUnderline.value = !isUnderline.value
}

const toggleStrikethrough = () => {
  isStrikethrough.value = !isStrikethrough.value
}

const toggleSuperscript = () => {
  isSuperscript.value = !isSuperscript.value
}

const toggleSubscript = () => {
  isSubscript.value = !isSubscript.value
}

const toggleCode = () => {
  isCode.value = !isCode.value
}

const toggleQuote = () => {
  isQuote.value = !isQuote.value
}

const clearFormat = () => {
  // 清除格式的实现
}

const toggleFormatPainter = () => {
  isFormatPainterActive.value = !isFormatPainterActive.value
}

const activateFormatPainter = () => {
  isFormatPainterActive.value = true
}

const toggleLink = () => {
  hasLink.value = !hasLink.value
}

const alignLeft = () => {
  isLeftAligned.value = true
  isCenterAligned.value = false
  isRightAligned.value = false
  isJustified.value = false
}

const alignCenter = () => {
  isLeftAligned.value = false
  isCenterAligned.value = true
  isRightAligned.value = false
  isJustified.value = false
}

const alignRight = () => {
  isLeftAligned.value = false
  isCenterAligned.value = false
  isRightAligned.value = true
  isJustified.value = false
}

const alignJustify = () => {
  isLeftAligned.value = false
  isCenterAligned.value = false
  isRightAligned.value = false
  isJustified.value = true
}

const toggleBulletList = () => {
  isBulletList.value = !isBulletList.value
}

const toggleOrderedList = () => {
  isOrderedList.value = !isOrderedList.value
}

const increaseIndent = () => {
  // 增加缩进的实现
}

const decreaseIndent = () => {
  // 减少缩进的实现
}

const increaseFirstLineIndent = () => {
  // 增加首行缩进的实现
}

const decreaseFirstLineIndent = () => {
  // 减少首行缩进的实现
}
</script>

<style lang="scss" scoped>
.rich-text-base {
  user-select: none;
}
.row {
  width: 100%;
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}
.font-size-btn {
  padding: 0;
}
.link-popover {
  width: 240px;

  .btns {
    margin-top: 10px;
    text-align: right;
  }
}
.list-wrap {
  width: 176px;
  color: #666;
  padding: 8px;
  margin: -12px;
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
}
.list {
  background-color: $lightGray;
  padding: 4px 4px 4px 20px;
  cursor: pointer;

  &:not(:nth-child(3n)) {
    margin-right: 8px;
  }

  &:nth-child(4),
  &:nth-child(5),
  &:nth-child(6) {
    margin-top: 8px;
  }

  &:hover {
    color: $themeColor;

    span {
      background-color: $themeColor;
    }
  }
}
.list-item {
  width: 24px;
  height: 12px;
  position: relative;
  font-size: 12px;
  top: -3px;

  span {
    width: 100%;
    height: 2px;
    display: inline-block;
    position: absolute;
    top: 8px;
    background-color: #666;
  }
}
.popover-btn {
  padding: 0 3px;
}
</style>