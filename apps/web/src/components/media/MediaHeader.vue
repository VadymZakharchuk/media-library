<script setup lang="ts">
import { computed } from 'vue';
import InputText from 'primevue/inputtext';
import Button from 'primevue/button';
import Select from 'primevue/select';
import SelectButton from 'primevue/selectbutton';
import { useMediaStore } from '@/stores/media';
import UserMenu from '@/components/auth/UserMenu.vue';
import { useToast } from 'primevue/usetoast';
import { MediaType } from '@/graphql/__generated__/types';

const mediaStore = useMediaStore();
const toast = useToast();
const searchQuery = computed({
  get: () => mediaStore.searchQuery,
  set: (value: string) => mediaStore.setSearchQuery(value),
});

const viewMode = computed({
  get: () => mediaStore.viewMode,
  set: (value: 'grid' | 'list') => mediaStore.setViewMode(value),
});

const sortBy = computed({
  get: () => mediaStore.sortBy,
  set: (value: 'name' | 'date' | 'size' | 'type') =>
    mediaStore.setSortBy(value),
});

const filterType = computed({
  get: () => mediaStore.filterType,
  set: (value: string | null) => mediaStore.setFilterType(value as MediaType),
});

const currentFolder = computed(() => {
  const folder = mediaStore.folders.find(
    (f) => f.id === mediaStore.currentFolder,
  );
  return folder?.name || 'All Files';
});

const itemCount = computed(() => mediaStore.filteredItems.length);
const selectedCount = computed(() => mediaStore.selectedCount);

const sortOptions = [
  { label: 'Date Modified', value: 'date' },
  { label: 'Name', value: 'name' },
  { label: 'Size', value: 'size' },
  { label: 'Type', value: 'type' },
];

const typeOptions = [
  { label: 'All Types', value: null },
  { label: 'Images', value: 'image' },
  { label: 'Videos', value: 'video' },
  { label: 'Documents', value: 'document' },
  { label: 'Audio', value: 'audio' },
];

const viewOptions = [
  { value: 'grid', icon: 'pi pi-th-large' },
  { value: 'list', icon: 'pi pi-list' },
];

const handleDeleteSelected = async () => {
  const idsToDelete = Array.from(mediaStore.selectedItems);

  if (idsToDelete.length === 0) return;

  try {
    await mediaStore.deleteItems(idsToDelete);

    toast.add({
      severity: 'success',
      summary: 'Deleted Successfully',
      detail: `Successfully deleted ${idsToDelete.length} item(s)`,
      life: 3000,
    });
  } catch (error) {
    toast.add({
      severity: 'error',
      summary: 'Delete Failed',
      detail: 'Could not delete files from the server. Check authorization.',
      life: 5000,
    });
  }
};
</script>

<template>
  <header class="border-b border-(--border) bg-(--background)">
    <div class="flex items-center justify-between px-6 py-4">
      <div>
        <h1 class="text-xl font-semibold text-(--foreground)">
          {{ currentFolder }}
        </h1>
        <p class="text-sm text-(--muted-foreground)">
          {{ itemCount }} {{ itemCount === 1 ? 'item' : 'items' }}
          <span v-if="selectedCount > 0"> • {{ selectedCount }} selected</span>
        </p>
      </div>

      <div class="flex items-center gap-3">
        <Button
          v-if="selectedCount > 0"
          label="Delete"
          icon="pi pi-trash"
          severity="danger"
          size="small"
          outlined
          @click="handleDeleteSelected"
        />

        <UserMenu />
      </div>
    </div>

    <div
      class="flex items-center justify-between px-6 py-3 bg-(--card) border-t border-(--border)"
    >
      <div class="flex items-center gap-3">
        <InputText
          id="over_label"
          v-model="searchQuery"
          placeholder="Search files..."
          class="w-64 bg-(--muted) border-(--border) text-(--foreground) placeholder:text-(--muted-foreground)"
        />
        <Select
          v-model="filterType"
          :options="typeOptions"
          option-label="label"
          option-value="value"
          placeholder="All Types"
          class="w-40 bg-(--muted) border-(--border)"
        />

        <Select
          v-model="sortBy"
          :options="sortOptions"
          option-label="label"
          option-value="value"
          placeholder="Sort by"
          class="w-44 bg-(--muted) border-(--border)"
        />
      </div>

      <div class="flex items-center gap-2">
        <SelectButton
          v-model="viewMode"
          :options="viewOptions"
          option-value="value"
          option-label="value"
          data-key="value"
        >
          <template #option="{ option }">
            <i :class="option.icon" />
          </template>
        </SelectButton>
      </div>
    </div>
  </header>
</template>
