<script setup lang="ts">
import { ref, computed } from 'vue';
import Dialog from 'primevue/dialog';
import Button from 'primevue/button';
import ProgressBar from 'primevue/progressbar';
import { useToast } from 'primevue/usetoast';
import { useMediaStore, type MediaItem } from '@/stores/media';
import { formatBytes } from '@/utils';

const props = defineProps<{
  visible: boolean;
}>();

const emit = defineEmits<{
  'update:visible': [value: boolean];
}>();

const mediaStore = useMediaStore();
const toast = useToast();

const dialogVisible = computed({
  get: () => props.visible,
  set: (value: boolean) => emit('update:visible', value),
});

const isDragOver = ref(false);
const uploadingFiles = ref<
  {
    file: File;
    progress: number;
    status: 'pending' | 'uploading' | 'complete' | 'error';
  }[]
>([]);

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

const getFileType = (mimeType: string): MediaItem['type'] => {
  if (mimeType.startsWith('image/')) return 'image';
  if (mimeType.startsWith('video/')) return 'video';
  if (mimeType.startsWith('audio/')) return 'audio';
  return 'document';
};

const handleFiles = (files: File[]) => {
  const maxSize = 100 * 1024 * 1024; // 100MB

  const validFiles = files.filter((file) => {
    if (file.size > maxSize) {
      toast.add({
        severity: 'error',
        summary: 'File too large',
        detail: `${file.name} exceeds 100MB`,
        life: 5000,
      });
      return false;
    }
    return true;
  });

  validFiles.forEach((file) => {
    const fileItem = { file, progress: 0, status: 'pending' as const };
    uploadingFiles.value.push(fileItem);
    simulateUpload(fileItem);
  });
};

const simulateUpload = (item: (typeof uploadingFiles.value)[0]) => {
  item.status = 'uploading';

  const interval = setInterval(() => {
    item.progress += Math.random() * 25;

    if (item.progress >= 100) {
      item.progress = 100;
      item.status = 'complete';
      clearInterval(interval);

      const type = getFileType(item.file.type);
      const newItem: MediaItem = {
        id: crypto.randomUUID(),
        name: item.file.name,
        type,
        size: item.file.size,
        url: URL.createObjectURL(item.file),
        thumbnail:
          type === 'image' ? URL.createObjectURL(item.file) : undefined,
        createdAt: new Date(),
        modifiedAt: new Date(),
        folder: 'root',
        tags: [],
        favorite: false,
      };
      mediaStore.addItem(newItem);
    }
  }, 300);
};

const getFileIcon = (file: File) => {
  const type = file.type;
  if (type.startsWith('image/')) return 'pi-image text-blue-400';
  if (type.startsWith('video/')) return 'pi-video text-purple-400';
  if (type.startsWith('audio/')) return 'pi-volume-up text-green-400';
  return 'pi-file text-gray-400';
};

const removeFile = (index: number) => {
  uploadingFiles.value.splice(index, 1);
};

const clearCompleted = () => {
  uploadingFiles.value = uploadingFiles.value.filter(
    (f) => f.status !== 'complete',
  );
};

const closeDialog = () => {
  if (uploadingFiles.value.some((f) => f.status === 'uploading')) return;
  uploadingFiles.value = [];
  dialogVisible.value = false;
};

const completedCount = computed(
  () => uploadingFiles.value.filter((f) => f.status === 'complete').length,
);
const totalCount = computed(() => uploadingFiles.value.length);
</script>

<template>
  <Dialog
    v-model:visible="dialogVisible"
    header="Upload Files"
    modal
    :draggable="false"
    class="w-full max-w-2xl mx-4"
    @hide="closeDialog"
  >
    <div
      class="border-2 border-dashed rounded-xl p-10 text-center transition-all duration-200"
      :class="
        isDragOver
          ? 'border-(--accent) bg-(--accent)/5 scale-[0.99]'
          : 'border-(--border) hover:border-(--muted-foreground)/50'
      "
      @dragover="handleDragOver"
      @dragleave="handleDragLeave"
      @drop="handleDrop"
    >
      <div
        class="w-16 h-16 mx-auto mb-4 rounded-full bg-(--muted) flex items-center justify-center"
      >
        <i class="pi pi-cloud-upload text-3xl text-(--muted-foreground)" />
      </div>
      <h3 class="text-lg font-medium text-(--foreground) mb-1">
        Drag and drop files here
      </h3>
      <p class="text-sm text-(--muted-foreground) mb-6">
        Maximum file size is 100MB
      </p>

      <input
        id="file-input"
        type="file"
        multiple
        class="hidden"
        @change="handleFileInput"
      >
      <label for="file-input">
        <Button
          as="span"
          label="Browse Files"
          icon="pi pi-folder-open"
          severity="secondary"
          class="cursor-pointer"
        />
      </label>
    </div>

    <div v-if="uploadingFiles.length > 0" class="mt-8">
      <div class="flex items-center justify-between mb-4 px-1">
        <h4
          class="text-xs font-bold uppercase tracking-wider text-(--muted-foreground)"
        >
          Queue: {{ completedCount }} / {{ totalCount }}
        </h4>
        <Button
          v-if="completedCount > 0"
          label="Clear completed"
          text
          size="small"
          class="py-0 text-xs"
          @click="clearCompleted"
        />
      </div>

      <div class="space-y-2 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
        <div
          v-for="(item, index) in uploadingFiles"
          :key="index"
          class="flex items-center gap-4 p-3 rounded-lg bg-(--muted)/50 border border-(--border)"
        >
          <div
            class="w-10 h-10 rounded bg-(--card) border border-(--border) flex items-center justify-center shrink-0"
          >
            <i :class="['pi', getFileIcon(item.file), 'text-lg']" />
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
      <Button
        label="Close"
        severity="secondary"
        outlined
        @click="closeDialog"
      />
    </template>
  </Dialog>
</template>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: var(--border);
  border-radius: 10px;
}
</style>
