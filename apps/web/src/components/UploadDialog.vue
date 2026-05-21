<script setup lang="ts">
import { ref, computed } from 'vue';
import Dialog from 'primevue/dialog';
import Button from 'primevue/button';
import ProgressBar from 'primevue/progressbar';
import { useToast } from 'primevue/usetoast';
import { useMediaStore } from '@/stores/media';
import { useAuthStore } from '@/stores/auth';
import { useMediaApi } from '@/api/media.api';
import { formatBytes } from '@/utils';
import { Media } from '@/graphql/__generated__/types';
import { useI18n } from 'vue-i18n';

const props = defineProps<{
  visible: boolean;
}>();

const emit = defineEmits<{
  'update:visible': [value: boolean];
}>();

const { t } = useI18n();
const mediaStore = useMediaStore();
const authStore = useAuthStore();
const toast = useToast();
const mediaApi = useMediaApi();

const dialogVisible = computed({
  get: () => props.visible,
  set: (value: boolean) => emit('update:visible', value),
});

const isDragOver = ref(false);
const fileInput = ref<HTMLInputElement | null>(null);

const uploadingFiles = ref<
  {
    file: File;
    progress: number;
    status: 'pending' | 'uploading' | 'complete' | 'error';
    description: string;
  }[]
>([]);

const hasPendingFiles = computed(() =>
  uploadingFiles.value.some((item) => item.status === 'pending'),
);

const isCurrentlyUploading = computed(() =>
  uploadingFiles.value.some((item) => item.status === 'uploading'),
);

const handleDragOver = (e: DragEvent) => {
  e.preventDefault();
  isDragOver.value = true;
};

const handleDragLeave = () => {
  isDragOver.value = false;
};

const handleDrop = (e: DragEvent) => {
  e.preventDefault();
  isDragOver.value = false;
  const files = e.dataTransfer?.files;
  if (files) handleFiles(Array.from(files));
};

const handleFileInput = (e: Event) => {
  const input = e.target as HTMLInputElement;
  if (input.files) handleFiles(Array.from(input.files));
};

const getFileType = (mimeType: string) => {
  if (mimeType.startsWith('image/')) return 'IMAGE';
  if (mimeType.startsWith('video/')) return 'VIDEO';
  if (mimeType.startsWith('audio/')) return 'AUDIO';
  return 'DOCUMENT';
};

const handleFiles = (files: File[]) => {
  const maxSize = 100 * 1024 * 1024;

  const validFiles = files.filter((file) => {
    if (file.size > maxSize) {
      toast.add({
        severity: 'error',
        summary: 'File too large',
        detail: `${file.name} exceeds the 100MB limit`,
        life: 5000,
      });
      return false;
    }
    return true;
  });

  validFiles.forEach((file) => {
    uploadingFiles.value.push({
      file,
      progress: 0,
      status: 'pending',
      description: '',
    });
  });
};

const processMediaUpload = async (item: (typeof uploadingFiles.value)[0]) => {
  item.status = 'uploading';

  try {
    const serverMedia = await mediaApi.mediaUpload(
      item.file,
      item.description,
      (prog) => {
        item.progress = prog;
      },
    );

    if (serverMedia) {
      item.status = 'complete';

      const type = getFileType(item.file.type);
      const newItem: Media = {
        id: serverMedia.id,
        name: serverMedia.name,
        type: serverMedia.type,
        size: item.file.size,
        url: serverMedia.url,
        thumbnail: type === 'IMAGE' ? serverMedia.url : undefined,
        shortDescription: item.description || 'No description',
        authorId: authStore.user?.id || 'anonymous',
        averageRating: 0,
        ratings: [],
        folder: 'root',
        tags: [],
        favorite: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mediaStore.addItem(newItem);

      toast.add({
        severity: 'success',
        summary: 'Success',
        detail: `${item.file.name} uploaded successfully`,
        life: 3000,
      });
    }
  } catch (error) {
    item.status = 'error';
    toast.add({
      severity: 'error',
      summary: 'Upload failed',
      detail: `Failed to upload ${item.file.name}`,
      life: 5000,
    });
  }
};

const uploadAllFiles = async () => {
  const pendingItems = uploadingFiles.value.filter(
    (item) => item.status === 'pending',
  );
  await Promise.all(pendingItems.map((item) => processMediaUpload(item)));
};

const removeFile = (index: number) => {
  uploadingFiles.value.splice(index, 1);
};

const closeDialog = () => {
  dialogVisible.value = false;
  uploadingFiles.value = [];
};
</script>

<template>
  <Dialog
    v-model:visible="dialogVisible"
    modal
    header="Upload Files"
    :style="{ width: '500px' }"
    :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
    @hide="closeDialog"
  >
    <div
      class="border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200"
      :class="
        isDragOver
          ? 'border-(--accent) bg-(--accent)/10 scale-[0.99]'
          : 'border-(--border) hover:border-(--accent)/50'
      "
      @dragover="handleDragOver"
      @dragleave="handleDragLeave"
      @drop="handleDrop"
      @click="fileInput?.click()"
    >
      <input
        ref="fileInput"
        type="file"
        multiple
        class="hidden"
        @change="handleFileInput"
        @click.stop
      />
      <div class="flex flex-col items-center gap-3">
        <div
          class="w-12 h-12 rounded-full bg-(--accent)/10 flex items-center justify-center text-(--accent)"
        >
          <i class="pi pi-cloud-upload text-xl" />
        </div>
        <div>
          <p class="text-sm font-medium text-(--foreground)">
            {{ t('media.drugDrop') }}
            <span class="text-(--accent)">{{ t('media.browse') }}</span>
          </p>
          <p class="text-xs text-(--muted-foreground) mt-1">
            {{ t('media.sizeLimit') }}
          </p>
        </div>
      </div>
    </div>

    <div
      v-if="uploadingFiles.length > 0"
      class="mt-6 max-h-[250px] overflow-y-auto pr-1 custom-scrollbar"
    >
      <p
        class="text-xs font-semibold uppercase tracking-wider text-(--muted-foreground) mb-3"
      >
        Queue ({{ uploadingFiles.length }})
      </p>
      <div class="flex flex-col gap-3">
        <div
          v-for="(item, index) in uploadingFiles"
          :key="index"
          class="flex items-center gap-4 p-3 rounded-lg border border-(--border) bg-(--card)/50"
        >
          <div
            class="w-8 h-8 rounded bg-(--border) flex items-center justify-center text-(--muted-foreground) shrink-0"
          >
            <i
              class="pi"
              :class="{
                'pi-image': getFileType(item.file.type) === 'IMAGE',
                'pi-video': getFileType(item.file.type) === 'VIDEO',
                'pi-volume-up': getFileType(item.file.type) === 'AUDIO',
                'pi-file': getFileType(item.file.type) === 'DOCUMENT',
              }"
            />
          </div>

          <div class="flex-1 min-w-0">
            <div class="flex items-center justify-between mb-1.5">
              <span class="text-sm font-medium text-(--foreground) truncate">{{
                item.file.name
              }}</span>
              <span class="text-[10px] font-mono text-(--muted-foreground)">{{
                formatBytes(item.file.size)
              }}</span>
            </div>

            <div
              v-if="item.status === 'pending' || item.status === 'uploading'"
              class="mb-2"
            >
              <input
                v-model="item.description"
                type="text"
                :placeholder="t('media.description')"
                class="w-full text-xs p-1.5 rounded border border-(--border) bg-(--card) text-(--foreground) focus:outline-none focus:border-(--accent)"
              />
            </div>
            <p
              v-else-if="item.description"
              class="text-xs text-(--muted-foreground) mb-2 italic"
            >
              {{ item.description }}
            </p>

            <ProgressBar
              :value="item.progress"
              :show-value="false"
              class="h-1"
              :pt="{
                value: {
                  class:
                    item.status === 'complete'
                      ? 'bg-green-500'
                      : 'bg-(--accent)',
                },
              }"
            />
          </div>

          <div class="flex items-center min-w-[32px] justify-end">
            <i
              v-if="item.status === 'complete'"
              class="pi pi-check-circle text-green-500"
            />
            <i
              v-else-if="item.status === 'error'"
              class="pi pi-times-circle text-red-500"
            />
            <button
              v-else-if="item.status !== 'uploading'"
              type="button"
              class="p-1.5 rounded-full hover:bg-(--border) text-(--muted-foreground) transition-colors"
              @click="removeFile(index)"
            >
              <i class="pi pi-times text-xs" />
            </button>
          </div>
        </div>
      </div>
    </div>

    <template #footer>
      <div class="flex items-center justify-end gap-2 w-full">
        <Button
          label="Close"
          severity="secondary"
          outlined
          :disabled="isCurrentlyUploading"
          @click="closeDialog"
        />
        <Button
          v-if="hasPendingFiles"
          :label="
            `Upload All (` +
            uploadingFiles.filter((i) => i.status === 'pending').length +
            `)`
          "
          icon="pi pi-cloud-upload"
          severity="primary"
          :loading="isCurrentlyUploading"
          @click="uploadAllFiles"
        />
      </div>
    </template>
  </Dialog>
</template>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background-color: var(--border);
  border-radius: 2px;
}
</style>
