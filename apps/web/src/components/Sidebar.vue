<script setup lang="ts">
import { computed } from 'vue';
import Button from 'primevue/button';
import ProgressBar from 'primevue/progressbar';
import Menu from 'primevue/menu';
import { useMediaStore } from '@/stores/media';
import { formatBytes } from '@/utils';

const emit = defineEmits<{
  'open-upload': [];
}>();

const mediaStore = useMediaStore();

const folders = computed(() => mediaStore.folders);
const currentFolder = computed(() => mediaStore.currentFolder);
const storageUsed = computed(() => mediaStore.storageUsed);

const isFolderActive = (folderId: string) => currentFolder.value === folderId;

const getFolderSeverity = (folderId: string) =>
  isFolderActive(folderId) ? 'contrast' : 'secondary';

const storagePercentage = computed(() => {
  const maxStorage = 5 * 1024 * 1024 * 1024;
  return Math.min((storageUsed.value / maxStorage) * 100, 100);
});

const quickLinks = [
  {
    id: 'favorites',
    label: 'Favorites',
    icon: 'pi pi-star-fill',
    action: () => {},
  },
  { id: 'recent', name: 'Recent', icon: 'pi pi-history', action: () => {} },
  { id: 'shared', name: 'Shared', icon: 'pi pi-share-alt', action: () => {} },
  { id: 'trash', name: 'Trash', icon: 'pi pi-trash', action: () => {} },
];

const menuItems = computed(() =>
  folders.value.map((folder) => ({
    id: folder.id,
    name: folder.name,
    icon: `pi ${folder.icon}`,
    count: folder.itemCount,
  })),
);
</script>

<template>
  <aside
    class="w-64 shrink-0 flex flex-col border-r border-(--sidebar-border) bg-(--sidebar-bg)"
  >
    <div class="p-5 border-b border-(--sidebar-border)">
      <div class="flex items-center gap-3">
        <div
          class="w-9 h-9 rounded-lg bg-(--accent) flex items-center justify-center"
        >
          <i class="pi pi-images text-white text-lg" />
        </div>
        <span class="font-semibold text-lg text-(--foreground)">
          Media Library
        </span>
      </div>
    </div>

    <div class="p-4">
      <Button
        type="button"
        icon="pi pi-cloud-upload"
        label="Upload Files"
        class="w-full h-10 flex items-center justify-center gap-2 rounded-md bg-(--foreground) text-(--background) hover:opacity-90 transition-opacity font-medium"
        @click="emit('open-upload')"
      />
    </div>

    <nav class="flex-1 overflow-y-auto px-3">
      <div class="mb-6">
        <div
          class="px-3 py-2 text-xs font-medium text-(--muted-foreground) uppercase tracking-wider"
        >
          Library
        </div>
        <Menu :model="menuItems" class="w-full border-none bg-transparent p-0">
          <template #item="{ item }">
            <Button
              :icon="item.icon"
              :label="item.name"
              :badge="item.count > 0 ? item.count.toString() : undefined"
              :severity="getFolderSeverity(item.id)"
              class="justify-start gap-3 mb-1 px-2"
              fluid
              @click="mediaStore.setCurrentFolder(item.id)"
            />
          </template>
        </Menu>
      </div>

      <div class="mb-6">
        <div
          class="px-3 py-2 text-xs font-medium text-(--muted-foreground) uppercase tracking-wider"
        >
          Quick Access
        </div>
        <Menu :model="quickLinks" class="w-full border-none bg-transparent p-0">
          <template #item="{ item }">
            <Button
              :label="item.name"
              :icon="item.icon"
              severity="secondary"
              text
              fluid
              class="justify-start gap-3 mb-1 px-2"
              @click="item.action"
            />
          </template>
        </Menu>
      </div>
    </nav>

    <div class="p-4 border-t border-(--sidebar-border)">
      <div class="text-xs text-(--muted-foreground) mb-2">Storage</div>
      <ProgressBar
        :value="storagePercentage"
        :show-value="false"
        class="h-1.5 mb-2"
      />
      <div class="text-xs text-(--muted-foreground)">
        {{ formatBytes(storageUsed) }} of 5 GB used
      </div>
    </div>
  </aside>
</template>
