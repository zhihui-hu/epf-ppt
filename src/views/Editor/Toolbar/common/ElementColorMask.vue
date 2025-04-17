<template>
  <div class="element-color-mask">
    <div class="title">{{ $t('editor.element.colorMask.title') }}</div>
    <div class="color-picker">
      <span>{{ $t('editor.element.colorMask.color') }}</span>
      <el-color-picker v-model="color" @change="handleColorChange" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch, computed } from 'vue'
import { storeToRefs } from 'pinia'
import tinycolor from 'tinycolor2'
import { useMainStore, useSlidesStore } from '@/store'
import useHistorySnapshot from '@/hooks/useHistorySnapshot'
import { useI18n } from 'vue-i18n'

import ColorButton from '@/components/ColorButton.vue'
import ColorPicker from '@/components/ColorPicker/index.vue'
import Switch from '@/components/Switch.vue'
import Popover from '@/components/Popover.vue'

const slidesStore = useSlidesStore()
const { handleElement, handleElementId } = storeToRefs(useMainStore())
const { theme } = storeToRefs(slidesStore)

const { addHistorySnapshot } = useHistorySnapshot()
const { t } = useI18n()

const defaultColorMask = computed(() => {
  const themeColor = theme.value.themeColors[0]
  return tinycolor(themeColor).setAlpha(0.5).toRgbString()
})
const color = ref('')
const hasColorMask = ref(false)

watch(handleElement, () => {
  if (!handleElement.value || handleElement.value.type !== 'image') return

  if (handleElement.value.colorMask) {
    color.value = handleElement.value.colorMask
    hasColorMask.value = true
  }
  else hasColorMask.value = false
}, { deep: true, immediate: true })

const toggleColorMask = (checked: boolean) => {
  if (!handleElement.value) return
  if (checked) {
    slidesStore.updateElement({ id: handleElement.value.id, props: { colorMask: defaultColorMask.value } })
  }
  else {
    slidesStore.removeElementProps({ id: handleElement.value.id, propName: 'colorMask' })
  }
  addHistorySnapshot()
}

const updateColorMask = (colorMask: string) => {
  slidesStore.updateElement({ id: handleElementId.value, props: { colorMask } })
  addHistorySnapshot()
}

const handleColorChange = (value) => {
  // Handle color change logic here
}
</script>

<style lang="scss" scoped>
.element-color-mask {
  padding: 10px;
}

.title {
  margin-bottom: 10px;
  font-weight: bold;
}

.color-picker {
  display: flex;
  align-items: center;
  gap: 10px;
}
</style>