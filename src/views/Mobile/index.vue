<template>
  <div class="mobile">
    <component :is="currentComponent" :changeMode="changeMode"></component>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref, onMounted, nextTick } from 'vue'
import type { Mode } from '@/types/mobile'
import { useSlidesStore } from '@/store/slides'
import MobileEditor from './MobileEditor/index.vue'
import MobilePlayer from './MobilePlayer.vue'
import MobilePreview from './MobilePreview.vue'

const mode = ref<Mode>('preview')
const locale = ref('zh-CN')
const report = ref({})
const slidesStore = useSlidesStore()

const changeMode = (_mode: Mode) => mode.value = _mode

const currentComponent = computed(() => {
  const componentMap = {
    'editor': MobileEditor,
    'player': MobilePlayer,
    'preview': MobilePreview,
  }
  return componentMap[mode.value] || null
})


onMounted(() => nextTick(init))
const init = () => {
  const params = new URLSearchParams(window.location.search)
  try {
    const dataParams = JSON.parse((params.get('data') || '{}'))
    if (!dataParams) return
    const lang = params.get('lang')
    locale.value = lang!
    report.value = dataParams
    console.log("report===========", report.value)
    console.log("中文===========", report.value.report.slides)
    console.log("英文===========", report.value.reportUs.slides)
    setCurrentPPT(lang!)
  } catch (error) {
    console.log(error)
  }
}
const setCurrentPPT = (lang: string) => {
  const data = lang === 'en-US' ? report.value.reportUs : report.value.report
  if (data) {
    slidesStore.setTitle(data.title)
    slidesStore.setSlides(data.slides)
  }
}
</script>

<style lang="scss" scoped>
.mobile {
  height: 100%;
}
</style>