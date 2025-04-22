<template>
  <div class="editor-header">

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
    <div class="left">
      <Popover trigger="click" placement="bottom-start" v-model:value="mainMenuVisible">
        <template #content>
          <!-- <PopoverMenuItem @click="openAIPPTDialog(); mainMenuVisible = false">AI 生成 PPT</PopoverMenuItem> -->
          <FileInput accept="application/vnd.openxmlformats-officedocument.presentationml.presentation" @change="files => {
            importPPTXFile(files)
            mainMenuVisible = false
          }">
            <PopoverMenuItem>{{ $t('editor.file.import') }} pptx</PopoverMenuItem>
          </FileInput>
          <!-- <FileInput accept=".PPT" @change="files => {
            importSpecificFile(files)
            mainMenuVisible = false
          }">
            <PopoverMenuItem>导入 PPT 文件</PopoverMenuItem>
          </FileInput> -->
          <PopoverMenuItem @click="setDialogForExport('pptx')">{{ $t('editor.file.export') }}</PopoverMenuItem>
          <!-- <PopoverMenuItem @click="resetSlides(); mainMenuVisible = false">重置幻灯片</PopoverMenuItem> -->
          <PopoverMenuItem @click="openMarkupPanel(); mainMenuVisible = false">{{ $t('editor.panels.markup') }}
          </PopoverMenuItem>
          <!-- <PopoverMenuItem @click="goLink('https:///issues')">意见反馈</PopoverMenuItem> -->
          <!-- <PopoverMenuItem @click="goLink('https:///blob/master/doc/Q&A.md')">常见问题</PopoverMenuItem> -->
          <PopoverMenuItem @click="mainMenuVisible = false; hotkeyDrawerVisible = true">{{ $t('editor.help.help') }}
          </PopoverMenuItem>
        </template>
        <div class="menu-item">
          <IconHamburgerButton class="icon" />
        </div>
      </Popover>


      <div class="title">
        <Input class="title-input" ref="titleInputRef" v-model:value="titleValue" @blur="handleUpdateTitle()"
          v-if="editingTitle"></Input>
        <div class="title-text" @click="startEditTitle()" :title="title" v-else>{{ title }}</div>
      </div>
      <div class="title" @click="handleBack">
        <div class="title-text">
          <IconLeft class="icon" />
          {{ $t('common.back') }}
        </div>
      </div>


    </div>

    <div class="right">
      <div class="group-menu-item">
        <div class="menu-item" v-tooltip="$t('screen.controls.next')" @click="enterScreening()">
          <IconPpt class="icon" />
        </div>
        <Popover trigger="click" center>
          <template #content>
            <PopoverMenuItem @click="enterScreeningFromStart()"> {{ $t('screen.controls.first') }}</PopoverMenuItem>
            <PopoverMenuItem @click="enterScreening()">{{ $t('screen.controls.next') }}
            </PopoverMenuItem>
          </template>
          <div class="arrow-btn">
            <IconDown class="arrow" />
          </div>
        </Popover>
      </div>

      <div class="">
        <ButtonGroup class="row" size="small">
          <Button size="small" @click="handleChangePPT('en-US')" :checked="locale === 'en-US'">
            EN
          </Button>
          <Button size="small" @click="handleChangePPT('zh-CN')" :checked="locale === 'zh-CN'">
            中
          </Button>
        </ButtonGroup>
      </div>

      <!-- <div class="menu-item" v-tooltip="'AI生成PPT'" @click="openAIPPTDialog(); mainMenuVisible = false">
        <span class="text ai">AI</span>
      </div> -->
      <Button size="small" @click="setDialogForExport('pptx')" tyle="flex: 1;">
        {{ $t('editor.file.export') }}
      </Button>
      <Button size="small" @click="handleSaveReport" tyle="flex: 1;">
        {{ $t('editor.file.save') }}
      </Button>
      <!-- <a class="github-link" v-tooltip="'Copyright © 2020-PRESENT '" href="https://" target="_blank">
        <div class="menu-item"><IconGithub class="icon" /></div>
      </a> -->
    </div>

    <Drawer :width="320" v-model:visible="hotkeyDrawerVisible" placement="right">
      <HotkeyDoc />
      <template v-slot:title>{{ $t('editor.help.help') }}</template>
    </Drawer>


    <FullscreenSpin :loading="exporting" :tip="$t('common.loading')" />
  </div>
</template>

<script lang="ts" setup>
import { nextTick, ref, onMounted, onUnmounted, computed } from 'vue'
import api from '@/services'
import { storeToRefs } from 'pinia'
import { useMainStore, useSlidesStore } from '@/store'
import useScreening from '@/hooks/useScreening'
import useImport from '@/hooks/useImport'
import useSlideHandler from '@/hooks/useSlideHandler'
import type { DialogForExportTypes } from '@/types/export'
import { generatePDF } from '@/utils/print'
import HotkeyDoc from './HotkeyDoc.vue'
import FileInput from '@/components/FileInput.vue'
import FullscreenSpin from '@/components/FullscreenSpin.vue'
import Drawer from '@/components/Drawer.vue'
import Input from '@/components/Input.vue'
import Popover from '@/components/Popover.vue'
import PopoverMenuItem from '@/components/PopoverMenuItem.vue'
import Button from '@/components/Button.vue'
import ButtonGroup from '@/components/ButtonGroup.vue'
import ThumbnailSlide from '@/views/components/ThumbnailSlide/index.vue'
import { useI18n } from 'vue-i18n';

const { locale } = useI18n();
const mainStore = useMainStore()
const slidesStore = useSlidesStore()
const { slides, viewportRatio, title, viewportSize, theme } = storeToRefs(slidesStore)
const { enterScreening, enterScreeningFromStart } = useScreening()
const { importSpecificFile, importPPTXFile, exporting } = useImport()
const { resetSlides } = useSlideHandler()


const mainMenuVisible = ref(false)
const hotkeyDrawerVisible = ref(false)
const editingTitle = ref(false)
const titleInputRef = ref<InstanceType<typeof Input>>()
const titleValue = ref('')
const report = ref<any>({})
const pdfReportRef = ref<HTMLDivElement>()
const pdfReportEnRef = ref<HTMLDivElement>()

onMounted(() => nextTick(init))
const currentJSON = computed(() => {
  return {
    title: title.value,
    width: viewportSize.value,
    height: viewportSize.value * viewportRatio.value,
    theme: theme.value,
    slides: slides.value,
  }
})
const init = () => {
  const params = new URLSearchParams(window.location.search)
  try {

    const dataParams = JSON.parse(decodeURIComponent(params.get('data')))
    if (!dataParams) return
    const lang = params.get('lang')
    locale.value = lang
    report.value = dataParams
    console.log("report===========", report.value)
    console.log("report.value.report===========", report.value.report.slides)
    console.log("report.value.reportUs===========", report.value.reportUs.slides)
    setCurrentPPT(lang)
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
      // 生成URL并立即打开预览
      // const url = URL.createObjectURL(zhPDFBlob)
      // // 立即打开预览
      // window.open(url, '_blank')

    }

    // 生成英文版本PDF
    let enPDFBlob: Blob | null = null
    if (pdfReportEnRef.value && report.value.reportUs.slides.length > 0) {
      enPDFBlob = await generatePDF(pdfReportEnRef.value, pageSize)
      // 生成URL并立即打开预览
      // const url = URL.createObjectURL(enPDFBlob)
      // // 立即打开预览
      // window.open(url, '_blank')
    }
    const zhFile = new File([zhPDFBlob!], `${report.value.report.title}.pdf`, { type: 'application/pdf' });
    const enFile = new File([enPDFBlob!], `${report.value.reportUs.title}.pdf`, { type: 'application/pdf' });
    const formData = new FormData();
    formData.append("files", zhFile);
    formData.append("files", enFile);
    const uploadRes = await api.batchUpload(formData);
    console.log(JSON.stringify(uploadRes.data))
    const message = uploadRes.data.map((it, index) => ({
      ...it,
      lang: index === 0 ? 'zh-CN' : 'en-US',
      report: index === 0 ? report.value.report : report.value.reportUs,
    }))
    // 发送数据到父组件
    window.parent.postMessage({
      type: '_ppt_save_post',
      message: JSON.stringify(message)
    }, '*')

  } catch (error) {
    console.error('生成PDF失败:', error)
  } finally {
    exporting.value = false
  }
}
onUnmounted(() => {
  window.removeEventListener('message', () => { })
})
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
const handleBack = () => {
  window.parent.postMessage({
    type: '_ppt_back',
  }, '*')
}
const startEditTitle = () => {
  titleValue.value = title.value
  editingTitle.value = true
  nextTick(() => titleInputRef.value?.focus())
}

const handleUpdateTitle = () => {
  slidesStore.setTitle(titleValue.value)
  editingTitle.value = false
}

const goLink = (url: string) => {
  window.open(url)
  mainMenuVisible.value = false
}

const setDialogForExport = (type: DialogForExportTypes) => {
  mainStore.setDialogForExport(type)
  mainMenuVisible.value = false
}

const openMarkupPanel = () => {
  mainStore.setMarkupPanelState(true)
}

const openAIPPTDialog = () => {
  mainStore.setAIPPTDialogState(true)
}
</script>

<style lang="scss" scoped>
.editor-header {
  background-color: #fff;
  user-select: none;
  border-bottom: 1px solid $borderColor;
  display: flex;
  justify-content: space-between;
  padding: 0 5px;
  position: relative;
  overflow: hidden;
  z-index: 100;
}

.left,
.right {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 5px;
}


.menu-item {
  height: 30px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 14px;
  padding: 0 10px;
  border-radius: $borderRadius;
  cursor: pointer;

  .icon {
    font-size: 18px;
    color: #666;
  }

  .text {
    width: 18px;
    text-align: center;
    font-size: 17px;
  }

  .ai {
    background: linear-gradient(270deg, #d897fd, #33bcfc);
    background-clip: text;
    color: transparent;
    font-weight: 700;
  }

  &:hover {
    background-color: #f1f1f1;
  }
}

.group-menu-item {
  height: 30px;
  display: flex;
  margin: 0 8px;
  padding: 0 2px;
  border-radius: $borderRadius;

  &:hover {
    background-color: #f1f1f1;
  }

  .menu-item {
    padding: 0 3px;
  }

  .arrow-btn {
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
  }
}

.title {
  height: 30px;
  margin-left: 2px;
  font-size: 13px;

  .title-input {
    width: 200px;
    height: 100%;
    padding-left: 0;
    padding-right: 0;

    ::v-deep(input) {
      height: 28px;
      line-height: 28px;
    }
  }

  .title-text {
    min-width: 20px;
    max-width: 400px;
    line-height: 30px;
    padding: 0 6px;
    border-radius: $borderRadius;
    cursor: pointer;

    @include ellipsis-oneline();

    &:hover {
      background-color: #f1f1f1;
    }
  }
}

.github-link {
  display: inline-block;
  height: 30px;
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
