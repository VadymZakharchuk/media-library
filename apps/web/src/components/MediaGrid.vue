<script setup lang="ts">
import { computed, ref } from 'vue';
import ContextMenu from 'primevue/contextmenu';
import { useConfirm } from 'primevue/useconfirm';
import { useToast } from 'primevue/usetoast';
import { useMediaStore, type MediaItem } from '@/stores/media';
import MediaCard from './MediaCard.vue';
import MediaListItem from './MediaListItem.vue';

const emit = defineEmits<{
  preview: [];
}>();

const mediaStore = useMediaStore();
const confirm = useConfirm();
const toast = useToast();

const items = computed(() => mediaStore.filteredItems);
const viewMode = computed(() => mediaStore.viewMode);
const selectedItems = computed(() => mediaStore.selectedItems);

const contextMenu = ref();
const contextMenuItem = ref<MediaItem | null>(null);

const contextMenuItems = computed(() => [
  {
    label: 'Preview',
    icon: 'pi pi-eye',
    command: () => handlePreview(contextMenuItem.value),
  },
  {
    label: 'Download',
    icon: 'pi pi-download',
    command: () => handleDownload(contextMenuItem.value),
  },
  {
    separator: true,
  },
  {
    label: contextMenuItem.value?.favorite
      ? 'Remove from Favorites'
      : 'Add to Favorites',
    icon: contextMenuItem.value?.favorite ? 'pi pi-star-fill' : 'pi pi-star',
    command: () => handleToggleFavorite(contextMenuItem.value),
  },
  {
    label: 'Copy Link',
    icon: 'pi pi-link',
    command: () => handleCopyLink(contextMenuItem.value),
  },
  {
    separator: true,
  },
  {
    label: 'Rename',
    icon: 'pi pi-pencil',
    command: () => handleRename(contextMenuItem.value),
  },
  {
    label: 'Delete',
    icon: 'pi pi-trash',
    class: 'text-red-500',
    command: () => handleDelete(contextMenuItem.value),
  },
]);

const handleContextMenu = (event: MouseEvent, item: MediaItem) => {
  contextMenuItem.value = item;
  contextMenu.value.show(event);
};

const handleSelect = (item: MediaItem) => {
  mediaStore.selectItem(item.id);
  emit('preview');
};

const handleToggleSelect = (item: MediaItem) => {
  mediaStore.toggleItemSelection(item.id);
};

const handlePreview = (item: MediaItem | null) => {
  if (!item) return;
  mediaStore.selectItem(item.id);
  emit('preview');
};

const handleDownload = (item: MediaItem | null) => {
  if (!item) return;
  const link = document.createElement('a');
  link.href = item.url;
  link.download = item.name;
  link.click();
  toast.add({
    severity: 'success',
    summary: 'Download Started',
    detail: item.name,
    life: 3000,
  });
};

const handleToggleFavorite = (item: MediaItem | null) => {
  if (!item) return;
  mediaStore.toggleFavorite(item.id);
  const message = item.favorite
    ? 'Removed from favorites'
    : 'Added to favorites';
  toast.add({
    severity: 'success',
    summary: message,
    detail: item.name,
    life: 3000,
  });
};

const handleCopyLink = (item: MediaItem | null) => {
  if (!item) return;
  navigator.clipboard.writeText(item.url);
  toast.add({
    severity: 'success',
    summary: 'Link Copied',
    detail: 'URL copied to clipboard',
    life: 3000,
  });
};

const handleRename = (item: MediaItem | null) => {
  if (!item) return;
  const newName = prompt('Enter new name:', item.name);
  if (newName && newName !== item.name) {
    mediaStore.renameItem(item.id, newName);
    toast.add({
      severity: 'success',
      summary: 'Renamed',
      detail: `File renamed to ${newName}`,
      life: 3000,
    });
  }
};

const handleDelete = (item: MediaItem | null) => {
  if (!item) return;
  confirm.require({
    message: `Are you sure you want to delete "${item.name}"?`,
    header: 'Delete Confirmation',
    icon: 'pi pi-exclamation-triangle',
    acceptProps: { severity: 'danger', label: 'Delete' },
    rejectProps: { severity: 'secondary', label: 'Cancel', text: true },
    accept: () => {
      mediaStore.deleteItems([item.id]);
      toast.add({
        severity: 'success',
        summary: 'Deleted',
        detail: item.name,
        life: 3000,
      });
    },
  });
};
</script>

<template>
  <div class="flex-1 overflow-auto p-6 bg-(--background)">
    <div
      v-if="items.length === 0"
      class="flex flex-col items-center justify-center h-full text-center"
    >
      <div
        class="w-20 h-20 rounded-full bg-(--muted) flex items-center justify-center mb-4"
      >
        <i class="pi pi-folder-open text-4xl text-(--muted-foreground)" />
      </div>
      <h3 class="text-lg font-medium text-(--foreground) mb-2">
        No files found
      </h3>
      <p class="text-(--muted-foreground) mb-4">
        Upload some files or try a different search
      </p>
    </div>

    <div
      v-else-if="viewMode === 'grid'"
      class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4"
    >
      <MediaCard
        v-for="item in items"
        :key="item.id"
        :item="item"
        :selected="selectedItems.has(item.id)"
        @click="handleSelect(item)"
        @toggle-select="handleToggleSelect(item)"
        @context-menu="handleContextMenu($event, item)"
        @toggle-favorite="handleToggleFavorite(item)"
      />
    </div>

    <div v-else class="space-y-2">
      <div
        class="grid grid-cols-[1fr_120px_120px_100px_40px] gap-4 px-4 py-2 text-xs font-medium text-(--muted-foreground) uppercase tracking-wider border-b border-(--border)"
      >
        <div>Name</div>
        <div>Size</div>
        <div>Modified</div>
        <div>Type</div>
        <div />
      </div>

      <MediaListItem
        v-for="item in items"
        :key="item.id"
        :item="item"
        :selected="selectedItems.has(item.id)"
        @click="handleSelect(item)"
        @toggle-select="handleToggleSelect(item)"
        @context-menu="handleContextMenu($event, item)"
        @toggle-favorite="handleToggleFavorite(item)"
      />
    </div>

    <ContextMenu
      ref="contextMenu"
      :model="contextMenuItems"
    />
  </div>
</template>
