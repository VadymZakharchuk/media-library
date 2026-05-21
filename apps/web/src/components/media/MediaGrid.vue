<script setup lang="ts">
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import ContextMenu from 'primevue/contextmenu';
import DataView from 'primevue/dataview';
import { useConfirm } from 'primevue/useconfirm';
import { useToast } from 'primevue/usetoast';
import { useMediaStore } from '@/stores/media';
import { getContextMenuItemsConfig } from '@/configs/contextMenuItems.config';
import type { Media } from '@/graphql/__generated__/types.ts';
import MediaCard from './MediaCard.vue';
import MediaListItem from './MediaListItem.vue';

const emit = defineEmits<{
  preview: [];
}>();

const { t } = useI18n();
const mediaStore = useMediaStore();
const confirm = useConfirm();
const toast = useToast();

const items = computed(() => mediaStore.filteredItems);
const viewMode = computed(() => mediaStore.viewMode);
const selectedItems = computed(() => mediaStore.selectedItems);

const rowsPerPage = ref(12);
const contextMenu = ref();
const contextMenuItem = ref<Media | null>(null);

const contextMenuItems = computed(() =>
  getContextMenuItemsConfig(t, contextMenuItem.value, {
    onPreview: () => handlePreview(contextMenuItem.value),
    onDownload: () => handleDownload(contextMenuItem.value),
    onToggleFavorite: () => handleToggleFavorite(contextMenuItem.value),
    onCopyLink: () => handleCopyLink(contextMenuItem.value),
    onRename: () => handleRename(contextMenuItem.value),
    onDelete: () => handleDelete(contextMenuItem.value),
  }),
);

const handleContextMenu = (event: MouseEvent, item: Media) => {
  contextMenuItem.value = item;
  contextMenu.value.show(event);
};

const handleSelect = (item: Media) => {
  mediaStore.selectItem(item.id);
  emit('preview');
};

const handleToggleSelect = (item: Media) => {
  mediaStore.toggleItemSelection(item.id);
};

const handlePreview = (item: Media | null) => {
  if (!item) return;
  mediaStore.selectItem(item.id);
  emit('preview');
};

const handleDownload = (item: Media | null) => {
  if (!item) return;
  const link = document.createElement('a');
  link.href = item.url;
  link.download = item.name;
  link.click();
  toast.add({
    severity: 'success',
    summary: t('media.messages.downloadStarted'),
    detail: item.name,
    life: 3000,
  });
};

const handleToggleFavorite = (item: Media | null) => {
  if (!item) return;
  mediaStore.toggleFavorite(item.id);
  const message = item.favorite
    ? t('media.actions.removeFromFavorites')
    : t('media.actions.addToFavorites');
  toast.add({
    severity: 'success',
    summary: message,
    detail: item.name,
    life: 3000,
  });
};

const handleCopyLink = (item: Media | null) => {
  if (!item) return;
  navigator.clipboard.writeText(item.url);
  toast.add({
    severity: 'success',
    summary: t('media.messages.linkCopied'),
    detail: t('media.messages.urlCopied'),
    life: 3000,
  });
};

const handleRename = (item: Media | null) => {
  if (!item) return;
  const newName = prompt(t('media.actions.rename') + ':', item.name);
  if (newName && newName !== item.name) {
    mediaStore.renameItem(item.id, newName);
    toast.add({
      severity: 'success',
      summary: t('media.messages.renamed'),
      detail: t('media.messages.fileRenamed', { name: newName }),
      life: 3000,
    });
  }
};

const handleDelete = (item: Media | null) => {
  if (!item) return;
  confirm.require({
    message: t('media.messages.deleteConfirm', { name: item.name }),
    header: t('media.messages.deleteHeader'),
    icon: 'pi pi-exclamation-triangle',
    acceptProps: { severity: 'danger', label: t('media.actions.delete') },
    rejectProps: { severity: 'secondary', label: 'Cancel', text: true },
    accept: () => {
      mediaStore.deleteItems([item.id]);
      toast.add({
        severity: 'success',
        summary: t('media.actions.delete'),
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
        {{ $t('media.noFiles') }}
      </h3>
      <p class="text-(--muted-foreground) mb-4">
        {{ $t('media.uploadPrompt') }}
      </p>
    </div>

    <DataView
      v-else
      :value="items"
      :layout="viewMode || 'grid'"
      :paginator="items.length > rowsPerPage"
      :rows="rowsPerPage"
      paginatorPosition="bottom"
      class="media-dataview"
    >
      <template #grid="slotProps">
        <div
          class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 w-full"
        >
          <MediaCard
            v-for="item in slotProps.items || items"
            :key="item.id"
            :item="item"
            :selected="selectedItems.has(item.id)"
            @open-preview="handleSelect(item)"
            @toggle-select="handleToggleSelect(item)"
            @context-menu="handleContextMenu($event, item)"
            @toggle-favorite="handleToggleFavorite(item)"
          />
        </div>
      </template>

      <template #list="slotProps">
        <div class="space-y-2 w-full">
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
            v-for="item in slotProps.items || items"
            :key="item.id"
            :item="item"
            :selected="selectedItems.has(item.id)"
            @click="handleSelect(item)"
            @toggle-select="handleToggleSelect(item)"
            @context-menu="handleContextMenu($event, item)"
            @toggle-favorite="handleToggleFavorite(item)"
          />
        </div>
      </template>
    </DataView>

    <ContextMenu ref="contextMenu" :model="contextMenuItems" />
  </div>
</template>

<style scoped>
:deep(.p-dataview-content) {
  background: transparent !important;
}
:deep(.p-paginator) {
  background: transparent !important;
  border: none !important;
}
:deep(.p-dataview-paginator-bottom) {
  margin-top: 3rem;
}
</style>
