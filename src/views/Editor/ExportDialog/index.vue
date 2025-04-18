<template>
  <div class="export-dialog">
    <Tabs :tabs="tabs" :value="dialogForExport" card
      @update:value="key => setDialogForExport(key as DialogForExportTypes)" />
    <div class="content">
      <component :is="currentDialogComponent" @close="setDialogForExport('')"></component>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useMainStore } from '@/store'
import type { DialogForExportTypes } from '@/types/export'
import { useI18n } from 'vue-i18n'

import ExportImage from './ExportImage.vue'
import ExportJSON from './ExportJSON.vue'
import ExportPDF from './ExportPDF.vue'
import ExportPPTX from './ExportPPTX.vue'
import ExportSpecificFile from './ExportSpecificFile.vue'
import Tabs from '@/components/Tabs.vue'

interface TabItem {
  key: DialogForExportTypes
  label: string
}

const { t } = useI18n()
const mainStore = useMainStore()
const { dialogForExport } = storeToRefs(mainStore)

const setDialogForExport = mainStore.setDialogForExport

let tabs: TabItem[] = [

  { key: 'pptx', label: t('editor.export.exportPPTX') },
  { key: 'image', label: t('editor.export.exportImage') },
  { key: 'pdf', label: t('editor.export.exportPDF') },
]
if (import.meta.env.VITE_APP_ENV === 'development') {
  tabs = [
    ...tabs,
    { key: 'PPT', label: t('editor.export.exportPPT') },
    { key: 'json', label: t('editor.export.exportJSON') },
  ]
}

const currentDialogComponent = computed<unknown>(() => {
  const dialogMap = {
    'image': ExportImage,
    'json': ExportJSON,
    'pdf': ExportPDF,
    'pptx': ExportPPTX,
    'PPT': ExportSpecificFile,
  }
  if (dialogForExport.value) return dialogMap[dialogForExport.value] || null
  return null
})
</script>

<style lang="scss" scoped>
.export-dialog {
  margin: -20px;
}

.content {
  height: 460px;
  padding: 12px;
  font-size: 13px;

  @include overflow-overlay();
}
</style>