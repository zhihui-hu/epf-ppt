<template>
  <div class="mobile-editor-header">
    <div class="save-thumbnails-view">
      <div v-if="report.report" class="thumbnails" ref="pdfReportRef">
        <ThumbnailSlide class="thumbnail" :class="{ 'break-page': (index + 1) % 1 === 0 }"
          v-for="(slide, index) in report.report.slides" :key="slide.id" :slide="slide" :size="1600" />
      </div>
    </div>
    <div class="save-thumbnails-view">
      <div v-if="report.reportUs" class="thumbnails" ref="pdfReportEnRef">
        <ThumbnailSlide class="thumbnail" :class="{ 'break-page': (index + 1) % 1 === 0 }"
          v-for="(slide, index) in report.reportUs.slides" :key="slide.id" :slide="slide" :size="1600" />
      </div>
    </div>
    <div @click="handleBack">
      <IconLeft class="icon" />
      {{ $t('common.back') }}
    </div>

    <div class="history">
      <div class="history-item" :class="{ 'disable': !canUndo }" @click.stop="undo()">
        <IconBack /> {{ t('editor.edit.undo') }}
      </div>
      <div class="history-item" :class="{ 'disable': !canRedo }" @click.stop="redo()">
        <IconNext /> {{ t('editor.edit.redo') }}
      </div>
    </div>
    <!-- <div class="back" @click="changeMode('preview')">
      <IconLogout /> {{ t('mobile.editor.preview') }}
    </div> -->
    <ButtonGroup class="row" size="small">
      <Button size="small" @click="handleChangePPT('en-US')" :checked="locale === 'en-US'">
        EN
      </Button>
      <Button size="small" @click="handleChangePPT('zh-CN')" :checked="locale === 'zh-CN'">
        中
      </Button>
    </ButtonGroup>
    <Button size="small" @click="handleSaveReport">
      {{ $t('editor.file.save') }}
    </Button>
    <FullscreenSpin :loading="exporting" :tip="$t('common.loading')" />
    <!-- <FullscreenSpin :loading="true" :tip="$t('common.loading')" /> -->
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, nextTick, computed } from 'vue'
import { storeToRefs } from 'pinia'
import useImport from '@/hooks/useImport'
import api from '@/services'
import { useSlidesStore } from '@/store/slides'
import { useSnapshotStore } from '@/store'
import type { Mode } from '@/types/mobile'
import useHistorySnapshot from '@/hooks/useHistorySnapshot'
import { useI18n } from 'vue-i18n'
import { generatePDF } from '@/utils/print'

import Button from '@/components/Button.vue'
import ButtonGroup from '@/components/ButtonGroup.vue'
import FullscreenSpin from '@/components/FullscreenSpin.vue'
import ThumbnailSlide from '@/views/components/ThumbnailSlide/index.vue'

const props = defineProps<{
  changeMode: (mode: Mode) => void
}>()

const { canUndo, canRedo } = storeToRefs(useSnapshotStore())
const { redo, undo } = useHistorySnapshot()
const { t } = useI18n()

const { locale } = useI18n();
const report = ref<any>({})
const slidesStore = useSlidesStore()
const { slides, viewportRatio, title, viewportSize, theme } = storeToRefs(slidesStore)
const { importSpecificFile, importPPTXFile, exporting } = useImport()
const pdfReportRef = ref<HTMLDivElement>()
const pdfReportEnRef = ref<HTMLDivElement>()
const env = ref<any>({})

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
    if (uni) {
      uni.getEnv(function (res) {
        console.log('当前环境：' + JSON.stringify(res));
        env.value = res
      });
    } else {
      window.addEventListener('UniAppJSBridgeReady', function () {
        uni.getEnv(function (res) {
          console.log('当前环境：' + JSON.stringify(res));
          env.value = res
        });
      })
    }
  } catch (error) {
    console.log(error)
  }
}
const currentJSON = computed(() => {
  return {
    title: title.value,
    width: viewportSize.value,
    height: viewportSize.value * viewportRatio.value,
    theme: theme.value,
    slides: slides.value,
  }
})
const setCurrentPPT = (lang: string) => {
  const data = lang === 'en-US' ? report.value.reportUs : report.value.report
  if (data) {
    slidesStore.setTitle(data.title)
    slidesStore.setSlides(data.slides)
  }
}

const handleChangePPT = (type: string) => {
  const json = JSON.parse(JSON.stringify(currentJSON.value))
  if (locale.value === 'zh-CN') {
    report.value.report = json
  } else {
    report.value.reportUs = json
  }
  locale.value = type
  setCurrentPPT(type)
}
const postMessage = (type: string, message: string) => {
  // if (env.value.h5) {
  //   window.parent.postMessage({
  //     type: type,
  //     message: message
  //   }, '*')
  // } else if (env.value.plus) {
  // 我真的服气了 android环境居然是 h5 就这样吧 两个都发送
  if (uni) {
    uni.postMessage({
      data: {
        type: type,
        message: message
      }
    });
  }
  window.parent.postMessage({
    type: type,
    message: message
  }, '*')

  // }
}
const handleBack = () => {
  postMessage('_ppt_back', 'back');
}

const handleSaveReport = async () => {
  exporting.value = true
  try {
    // 保存当前状态到report对象
    const json = JSON.parse(JSON.stringify(currentJSON.value))
    if (locale.value === 'zh-CN') {
      report.value.report = json
    } else {
      report.value.reportUs = json
    }

    await nextTick()
    const pageSize = {
      width: 1600,
      height: 1600 * viewportRatio.value,
      margin: 50,
    }

    // 生成中文版本PDF
    let zhPDFBlob: Blob | null = null
    if (pdfReportRef.value && report.value.report.slides.length > 0) {
      zhPDFBlob = await generatePDF(pdfReportRef.value, pageSize)
      // // 生成URL并立即打开预览
      // const url = URL.createObjectURL(zhPDFBlob)
      // // // 立即打开预览
      // window.open(url, '_blank')

    }

    // 生成英文版本PDF
    let enPDFBlob: Blob | null = null
    if (pdfReportEnRef.value && report.value.reportUs.slides.length > 0) {
      enPDFBlob = await generatePDF(pdfReportEnRef.value, pageSize)
      // // 生成URL并立即打开预览
      // const url = URL.createObjectURL(enPDFBlob)
      // // // 立即打开预览
      // window.open(url, '_blank')
    }
    const zhFile = new File([zhPDFBlob!], `${report.value.report.title}.pdf`, { type: 'application/pdf' });
    const enFile = new File([enPDFBlob!], `${report.value.reportUs.title}.pdf`, { type: 'application/pdf' });
    const formData = new FormData();
    formData.append("files", zhFile);
    formData.append("files", enFile);
    const uploadRes = await api.batchUpload(formData);
    if (uploadRes.code === 401) {
      postMessage('_ppt_logout', '_ppt_logout');
      return
    }
    console.log(JSON.stringify(uploadRes))
    const message = uploadRes.data.map((it: any, index: number) => ({
      ...it,
      lang: index === 0 ? 'zh-CN' : 'en-US',
      report: index === 0 ? report.value.report : report.value.reportUs,
    }))

    postMessage('_ppt_save_post', JSON.stringify(message));

  } catch (error) {
    console.error('生成PDF失败:', error)
  } finally {
    exporting.value = false
  }
}
</script>

<style lang="scss" scoped>
.mobile-editor-header {
  padding-top: var(--status-bar-height);
  height: 50px;
  background-color: #fff;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 18px;
  font-size: 13px;
  box-shadow: 0 0 15px 0 rgba(0, 0, 0, 0.1);
  position: relative;
  z-index: 2;
}

.history {
  display: flex;
  justify-content: center;
  align-items: center;
}

.history-item {
  margin-right: 20px;

  &.disable {
    opacity: .5;
  }
}

.save-thumbnails-view {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: #fff;
  }
}

.thumbnail {
  &.break-page {
    break-after: page;
  }
}
</style>