<template>
  <MoveablePanel 
    class="notes-panel" 
    :width="300" 
    :height="130" 
    :title="t('editor.markupPanel.title')" 
    :left="-270" 
    :top="90"
    @close="close()"
  >
    <div class="container">
      <div class="row">
        <div style="width: 40%;">{{ t('editor.markupPanel.currentSlideType') }}</div>
        <Select
          style="width: 60%;"
          :value="slideType"
          @update:value="value => updateSlide(value as SlideType | '')"
          :options="slideTypeOptions"
        />
      </div>
      <div class="row" v-if="handleElement && (handleElement.type === 'text' || (handleElement.type === 'shape' && handleElement.text))">
        <div style="width: 40%;">{{ t('editor.markupPanel.currentTextType') }}</div>
        <Select
          style="width: 60%;"
          :value="textType"
          @update:value="value => updateElement(value as TextType | '')"
          :options="textTypeOptions"
        />
      </div>
      <div class="row" v-else-if="handleElement && handleElement.type === 'image'">
        <div style="width: 40%;">{{ t('editor.markupPanel.currentImageType') }}</div>
        <Select
          style="width: 60%;"
          :value="imageType"
          @update:value="value => updateElement(value as ImageType | '')"
          :options="imageTypeOptions"
        />
      </div>
      <div class="placeholder" v-else>{{ t('editor.markupPanel.placeholder') }}</div>
    </div>
  </MoveablePanel>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useMainStore, useSlidesStore } from '@/store'
import type { ImageType, SlideType, TextType } from '@/types/slides'
import { useI18n } from 'vue-i18n'

import MoveablePanel from '@/components/MoveablePanel.vue'
import Select from '@/components/Select.vue'

const { t } = useI18n()
const slidesStore = useSlidesStore()
const mainStore = useMainStore()
const { currentSlide } = storeToRefs(slidesStore)
const { handleElement, handleElementId } = storeToRefs(mainStore)

const slideTypeOptions = computed(() => [
  { label: t('editor.markupPanel.unmarked'), value: '' },
  { label: t('editor.markupPanel.slideTypes.cover'), value: 'cover' },
  { label: t('editor.markupPanel.slideTypes.contents'), value: 'contents' },
  { label: t('editor.markupPanel.slideTypes.transition'), value: 'transition' },
  { label: t('editor.markupPanel.slideTypes.content'), value: 'content' },
  { label: t('editor.markupPanel.slideTypes.end'), value: 'end' },
])

const textTypeOptions = computed(() => [
  { label: t('editor.markupPanel.unmarked'), value: '' },
  { label: t('editor.markupPanel.textTypes.title'), value: 'title' },
  { label: t('editor.markupPanel.textTypes.subtitle'), value: 'subtitle' },
  { label: t('editor.markupPanel.textTypes.content'), value: 'content' },
  { label: t('editor.markupPanel.textTypes.item'), value: 'item' },
  { label: t('editor.markupPanel.textTypes.itemTitle'), value: 'itemTitle' },
  { label: t('editor.markupPanel.textTypes.notes'), value: 'notes' },
  { label: t('editor.markupPanel.textTypes.header'), value: 'header' },
  { label: t('editor.markupPanel.textTypes.footer'), value: 'footer' },
  { label: t('editor.markupPanel.textTypes.partNumber'), value: 'partNumber' },
  { label: t('editor.markupPanel.textTypes.itemNumber'), value: 'itemNumber' },
])

const imageTypeOptions = computed(() => [
  { label: t('editor.markupPanel.unmarked'), value: '' },
  { label: t('editor.markupPanel.imageTypes.pageFigure'), value: 'pageFigure' },
  { label: t('editor.markupPanel.imageTypes.itemFigure'), value: 'itemFigure' },
  { label: t('editor.markupPanel.imageTypes.background'), value: 'background' },
])

const slideType = computed(() => currentSlide.value?.type || '')
const textType = computed(() => {
  if (!handleElement.value) return ''
  if (handleElement.value.type === 'text') return handleElement.value.textType || ''
  if (handleElement.value.type === 'shape' && handleElement.value.text) return handleElement.value.text.type || ''
  return ''
})
const imageType = computed(() => {
  if (!handleElement.value) return ''
  if (handleElement.value.type === 'image') return handleElement.value.imageType || ''
  return ''
})

const updateSlide = (type: SlideType | '') => {
  if (type) slidesStore.updateSlide({ type })
  else {
    slidesStore.removeSlideProps({
      id: currentSlide.value.id,
      propName: 'type',
    })
  }
}

const updateElement = (type: TextType | ImageType | '') => {
  if (!handleElement.value) return
  if (handleElement.value.type === 'image') {
    if (type) {
      slidesStore.updateElement({ id: handleElementId.value, props: { imageType: type as ImageType } })
    }
    else {
      slidesStore.removeElementProps({
        id: handleElementId.value,
        propName: 'imageType',
      })
    }
  }
  if (handleElement.value.type === 'text') {
    if (type) {
      slidesStore.updateElement({ id: handleElementId.value, props: { textType: type as TextType } })
    }
    else {
      slidesStore.removeElementProps({
        id: handleElementId.value,
        propName: 'textType',
      })
    }
  }
  if (handleElement.value.type === 'shape') {
    const text = handleElement.value.text
    if (!text) return

    if (type) {
      slidesStore.updateElement({
        id: handleElementId.value,
        props: { text: { ...text, type: type as TextType } },
      })
    }
    else {
      delete text.type
      slidesStore.updateElement({
        id: handleElementId.value,
        props: { text },
      })
    }
  }
}

const close = () => {
  mainStore.setMarkupPanelState(false)
}
</script>

<style lang="scss" scoped>
.notes-panel {
  height: 100%;
  font-size: 12px;
  user-select: none;
}
.container {
  height: 100%;
  display: flex;
  flex-direction: column;
}
.row {
  width: 100%;
  display: flex;
  align-items: center;

  & + .row {
    margin-top: 5px;
  }
}
.placeholder {
  height: 30px;
  line-height: 30px;
  text-align: center;
  color: #999;
  font-style: italic;
  border: 1px dashed #ccc;
  border-radius: $borderRadius;
  margin-top: 5px;
}
</style>