<template>
  <div class="element-opacity">
    <div class="title">{{ $t('editor.element.opacity.title') }}</div>
    
    <div class="row">
      <div class="label">{{ $t('editor.element.opacity.value') }}</div>
      <Slider
        :min="0"
        :max="1"
        :step="0.1"
        :value="opacity"
        @update:value="value => updateOpacity(value as number)" 
        class="slider"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useMainStore, useSlidesStore } from '@/store'
import useHistorySnapshot from '@/hooks/useHistorySnapshot'
import { useI18n } from 'vue-i18n'
import Slider from '@/components/Slider.vue'

const slidesStore = useSlidesStore()
const { handleElement } = storeToRefs(useMainStore())
const { t } = useI18n()

const opacity = ref<number>(1)

watch(handleElement, () => {
  if (!handleElement.value) return
  opacity.value = 'opacity' in handleElement.value && handleElement.value.opacity !== undefined ? handleElement.value.opacity : 1
}, { deep: true, immediate: true })

const { addHistorySnapshot } = useHistorySnapshot()

const updateOpacity = (value: number) => {
  if (!handleElement.value) return
  const props = { opacity: value }
  slidesStore.updateElement({ id: handleElement.value.id, props })
  addHistorySnapshot()
}
</script>

<style lang="scss" scoped>
.element-opacity {
  padding: 10px;
}

.title {
  margin-bottom: 15px;
  font-weight: bold;
}

.row {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
}

.label {
  width: 40%;
}

.slider {
  flex: 1;
}
</style>