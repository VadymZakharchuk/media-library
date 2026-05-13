<script setup lang="ts">
import { computed } from 'vue';
import Dialog from 'primevue/dialog';
import Button from 'primevue/button';
import Chip from 'primevue/chip';
import Image from 'primevue/image';
import { useToast } from 'primevue/usetoast';
import { useMediaStore } from '@/stores/media';
import { formatBytes, formatDate } from '@/utils';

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

const item = computed(() => mediaStore.selectedItem);

const typeConfig = computed(() => {
  if (!item.value)
    return { icon: 'pi-file', color: 'bg-gray-500/20 text-gray-400' };
  switch (item.value.type) {
    case 'image':
      return { icon: 'pi-image', color: 'bg-blue-500/20 text-blue-400' };
    case 'video':
      return { icon: 'pi-video', color: 'bg-purple-500/20 text-purple-400' };
    case 'document':
      return { icon: 'pi-file-pdf', color: 'bg-orange-500/20 text-orange-400' };
    case 'audio':
      return { icon: 'pi-volume-up', color: 'bg-green-500/20 text-green-400' };
    default:
      return { icon: 'pi-file', color: 'bg-gray-500/20 text-gray-400' };
  }
});

const handleDownload = () => {
  if (!item.value) return;
  const link = document.createElement('a');
  link.href = item.value.url;
  link.download = item.value.name;
  link.click();
  toast.add({
    severity: 'success',
    summary: 'Download Started',
    detail: item.value.name,
    life: 3000,
  });
};

const handleCopyLink = () => {
  if (!item.value) return;
  navigator.clipboard.writeText(item.value.url);
  toast.add({
    severity: 'success',
    summary: 'Link Copied',
    detail: 'URL copied to clipboard',
    life: 3000,
  });
};

const handleToggleFavorite = () => {
  if (!item.value) return;
  mediaStore.toggleFavorite(item.value.id);
  const message = item.value.favorite
    ? 'Removed from favorites'
    : 'Added to favorites';
  toast.add({ severity: 'success', summary: message, life: 3000 });
};

const handleDelete = () => {
  if (!item.value) return;
  mediaStore.deleteItems([item.value.id]);
  dialogVisible.value = false;
  toast.add({
    severity: 'success',
    summary: 'Deleted',
    detail: item.value.name,
    life: 3000,
  });
};
</script>

<template>
  <Dialog
    v-model:visible="dialogVisible"
    :header="item?.name || 'Preview'"
    :modal="true"
    :draggable="false"
    class="w-full max-w-4xl mx-4"
  >
    <div v-if="item" class="flex flex-col lg:flex-row gap-6">
      <div class="flex-1 min-w-0">
        <div
          class="aspect-video rounded-xl overflow-hidden bg-(--muted) flex items-center justify-center border border-(--border)"
        >
          <Image
            v-if="item.type === 'image'"
            :src="item.url"
            :alt="item.name"
            preview
            class="max-w-full max-h-full object-contain"
          />

          <video
            v-else-if="item.type === 'video'"
            :src="item.url"
            controls
            class="max-w-full max-h-full"
          >
            Your browser does not support the video tag.
          </video>

          <div v-else-if="item.type === 'audio'" class="text-center p-8 w-full">
            <div
              class="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center"
            >
              <i class="pi pi-volume-up text-4xl text-green-400" />
            </div>
            <audio :src="item.url" controls class="w-full max-w-md mx-auto">
              Your browser does not support the audio tag.
            </audio>
          </div>

          <div v-else class="text-center p-8">
            <div
              class="w-20 h-20 mx-auto mb-4 rounded-xl flex items-center justify-center"
              :class="typeConfig.color"
            >
              <i :class="['pi', typeConfig.icon, 'text-4xl']" />
            </div>
            <p class="text-(--muted-foreground) mb-4">Preview not available</p>
            <Button
              label="Download to view"
              icon="pi pi-download"
              severity="secondary"
              size="small"
              @click="handleDownload"
            />
          </div>
        </div>
      </div>

      <div class="w-full lg:w-72 shrink-0">
        <div class="space-y-6">
          <section>
            <h4
              class="text-[10px] font-bold text-(--muted-foreground) uppercase tracking-widest mb-4"
            >
              File Information
            </h4>
            <dl class="space-y-3">
              <div>
                <dt class="text-[11px] text-(--muted-foreground)">Name</dt>
                <dd class="text-sm text-(--foreground) font-medium break-all">
                  {{ item.name }}
                </dd>
              </div>
              <div class="flex justify-between border-b border-(--border) pb-2">
                <dt class="text-xs text-(--muted-foreground)">Type</dt>
                <dd class="text-xs text-(--foreground) font-medium capitalize">
                  {{ item.type }}
                </dd>
              </div>
              <div class="flex justify-between border-b border-(--border) pb-2">
                <dt class="text-xs text-(--muted-foreground)">Size</dt>
                <dd class="text-xs text-(--foreground) font-medium">
                  {{ formatBytes(item.size) }}
                </dd>
              </div>
              <div>
                <dt class="text-[11px] text-(--muted-foreground)">Created</dt>
                <dd class="text-xs text-(--foreground)">
                  {{ formatDate(item.createdAt) }}
                </dd>
              </div>
              <div>
                <dt class="text-[11px] text-(--muted-foreground)">Modified</dt>
                <dd class="text-xs text-(--foreground)">
                  {{ formatDate(item.modifiedAt) }}
                </dd>
              </div>
            </dl>
          </section>

          <section v-if="item.tags.length">
            <h4
              class="text-[10px] font-bold text-(--muted-foreground) uppercase tracking-widest mb-3"
            >
              Tags
            </h4>
            <div class="flex flex-wrap gap-2">
              <Chip v-for="tag in item.tags" :key="tag">
                <span class="text-[10px] px-1 font-semibold leading-none">
                  {{ tag }}
                </span>
              </Chip>
            </div>
          </section>

          <section>
            <h4
              class="text-[10px] font-bold text-(--muted-foreground) uppercase tracking-widest mb-3"
            >
              Actions
            </h4>
            <div class="grid grid-cols-1 gap-2">
              <Button
                icon="pi pi-download"
                label="Download"
                severity="secondary"
                size="small"
                class="justify-start h-9"
                @click="handleDownload"
              />
              <Button
                icon="pi pi-link"
                label="Copy Link"
                severity="secondary"
                size="small"
                class="justify-start h-9"
                @click="handleCopyLink"
              />
              <Button
                :icon="
                  item.favorite
                    ? 'pi pi-star-fill text-yellow-400'
                    : 'pi pi-star'
                "
                :label="
                  item.favorite ? 'Remove from Favorites' : 'Add to Favorites'
                "
                severity="secondary"
                size="small"
                class="justify-start h-9"
                @click="handleToggleFavorite"
              />
              <Button
                icon="pi pi-trash"
                label="Delete File"
                severity="danger"
                size="small"
                outlined
                class="justify-start h-9 mt-2"
                @click="handleDelete"
              />
            </div>
          </section>
        </div>
      </div>
    </div>
  </Dialog>
</template>
