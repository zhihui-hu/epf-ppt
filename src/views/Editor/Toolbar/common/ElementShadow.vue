<template>
  <div class="element-shadow">
    <div class="title">{{ $t('editor.element.shadow.title') }}</div>
    
    <div class="shadow-options">
      <div class="option">
        <span>{{ $t('editor.element.shadow.color') }}</span>
        <el-color-picker v-model="color" @change="handleColorChange" />
      </div>
      
      <div class="option">
        <span>{{ $t('editor.element.shadow.blur') }}</span>
        <el-slider v-model="blur" :min="0" :max="50" @change="handleBlurChange" />
      </div>
      
      <div class="option">
        <span>{{ $t('editor.element.shadow.offsetX') }}</span>
        <el-slider v-model="offsetX" :min="-50" :max="50" @change="handleOffsetXChange" />
      </div>
      
      <div class="option">
        <span>{{ $t('editor.element.shadow.offsetY') }}</span>
        <el-slider v-model="offsetY" :min="-50" :max="50" @change="handleOffsetYChange" />
      </div>
    </div>
    
    <div class="presets">
      <div class="preset-title">{{ $t('editor.element.shadow.presets.title') }}</div>
      <div class="preset-buttons">
        <el-button 
          v-for="preset in presets" 
          :key="preset.name"
          @click="applyPreset(preset)"
        >
          {{ $t(`editor.element.shadow.${preset.name}`) }}
        </el-button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useMainStore, useSlidesStore } from '@/store'
import type { PPTElementShadow } from '@/types/slides'
import useHistorySnapshot from '@/hooks/useHistorySnapshot'
import { useI18n } from 'vue-i18n'

import ColorButton from '@/components/ColorButton.vue'
import ColorPicker from '@/components/ColorPicker/index.vue'
import Switch from '@/components/Switch.vue'
import Slider from '@/components/Slider.vue'
import Popover from '@/components/Popover.vue'

const slidesStore = useSlidesStore()
const { theme } = storeToRefs(slidesStore)
const { handleElement } = storeToRefs(useMainStore())
const { t } = useI18n()

const shadow = ref<PPTElementShadow>()
const hasShadow = ref(false)

const color = ref('#000000')
const blur = ref(0)
const offsetX = ref(0)
const offsetY = ref(0)

const presets = [
  { name: 'soft', color: '#000000', blur: 10, offsetX: 0, offsetY: 2 },
  { name: 'hard', color: '#000000', blur: 0, offsetX: 2, offsetY: 2 },
  { name: 'glow', color: '#ffffff', blur: 20, offsetX: 0, offsetY: 0 }
]

watch(handleElement, () => {
  if (!handleElement.value) return
  shadow.value = 'shadow' in handleElement.value ? handleElement.value.shadow : undefined
  hasShadow.value = !!shadow.value
  if (shadow.value) {
    color.value = shadow.value.color
    blur.value = shadow.value.blur
    offsetX.value = shadow.value.h
    offsetY.value = shadow.value.v
  }
}, { deep: true, immediate: true })

const { addHistorySnapshot } = useHistorySnapshot()

const updateShadow = (shadowProps: Partial<PPTElementShadow>) => {
  if (!handleElement.value || !shadow.value) return
  const _shadow = { ...shadow.value, ...shadowProps }
  slidesStore.updateElement({ id: handleElement.value.id, props: { shadow: _shadow } })
  addHistorySnapshot()
}

const toggleShadow = (checked: boolean) => {
  if (!handleElement.value) return
  if (checked) {
    const _shadow: PPTElementShadow = theme.value.shadow
    slidesStore.updateElement({ id: handleElement.value.id, props: { shadow: _shadow } })
  }
  else {
    slidesStore.removeElementProps({ id: handleElement.value.id, propName: 'shadow' })
  }
  addHistorySnapshot()
}

const handleColorChange = (value) => {
  updateShadow({ color: value })
}

const handleBlurChange = (value) => {
  updateShadow({ blur: value })
}

const handleOffsetXChange = (value) => {
  updateShadow({ h: value })
}

const handleOffsetYChange = (value) => {
  updateShadow({ v: value })
}

const applyPreset = (preset) => {
  color.value = preset.color
  blur.value = preset.blur
  offsetX.value = preset.offsetX
  offsetY.value = preset.offsetY
  updateShadow({ color: preset.color, blur: preset.blur, h: preset.offsetX, v: preset.offsetY })
}
</script>

<style lang="scss" scoped>
.element-shadow {
  padding: 10px;
}

.title {
  margin-bottom: 15px;
  font-weight: bold;
}

.shadow-options {
  margin-bottom: 20px;
}

.option {
  margin-bottom: 15px;
}

.option span {
  display: block;
  margin-bottom: 5px;
}

.presets {
  margin-top: 20px;
}

.preset-title {
  margin-bottom: 10px;
  font-weight: bold;
}

.preset-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
</style>