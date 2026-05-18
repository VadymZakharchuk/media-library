<script setup lang="ts">
import { ref } from 'vue';
import Sidebar from '@/components/Sidebar.vue';
import MediaGrid from '@/components/media/MediaGrid.vue';
import MediaHeader from '@/components/media/MediaHeader.vue';
import UploadDialog from '@/components/UploadDialog.vue';
import PreviewDialog from '@/components/PreviewDialog.vue';
import Toast from 'primevue/toast';
import ConfirmDialog from 'primevue/confirmdialog';

const uploadDialogVisible = ref(false);
const previewDialogVisible = ref(false);

const openUploadDialog = () => {
  uploadDialogVisible.value = true;
};

const openPreview = () => {
  previewDialogVisible.value = true;
};
</script>

<template>
  <div class="flex h-screen overflow-hidden dark">
    <Toast position="top-right" />
    <ConfirmDialog />

    <Sidebar @open-upload="openUploadDialog" />

    <main class="flex-1 flex flex-col overflow-hidden">
      <MediaHeader @open-upload="openUploadDialog" />

      <MediaGrid @preview="openPreview" />
    </main>

    <UploadDialog v-model:visible="uploadDialogVisible" />
    <PreviewDialog v-model:visible="previewDialogVisible" />
  </div>
</template>
