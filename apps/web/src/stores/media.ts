import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { Media, MediaType } from '@/graphql/__generated__/types.ts';
import { useMediaApi } from '@/api/media.api.ts';

export interface Folder {
  id: string;
  name: string;
  parentId: string | null;
  itemCount: number;
  icon: string;
}

export type ViewMode = 'grid' | 'list';
export type SortBy = 'name' | 'date' | 'size' | 'type';
export type SortOrder = 'asc' | 'desc';

const sampleFolders: Folder[] = [
  {
    id: 'root',
    name: 'All Files',
    parentId: null,
    itemCount: 0,
    icon: 'pi-folder',
  },
  {
    id: 'images',
    name: 'Images',
    parentId: 'root',
    itemCount: 0,
    icon: 'pi-image',
  },
  {
    id: 'videos',
    name: 'Videos',
    parentId: 'root',
    itemCount: 0,
    icon: 'pi-video',
  },
  {
    id: 'documents',
    name: 'Documents',
    parentId: 'root',
    itemCount: 0,
    icon: 'pi-file',
  },
  {
    id: 'audio',
    name: 'Audio',
    parentId: 'root',
    itemCount: 0,
    icon: 'pi-volume-up',
  },
];

export const useMediaStore = defineStore('media', () => {
  const mediaApi = useMediaApi();

  const items = ref<Media[]>([]);
  const folders = ref<Folder[]>(sampleFolders);
  const currentFolder = ref<string>('root');
  const selectedItems = ref<Set<string>>(new Set());
  const selectedItem = ref<Media | null>(null);
  const searchQuery = ref('');
  const viewMode = ref<ViewMode>('grid');
  const sortBy = ref<SortBy>('date');
  const sortOrder = ref<SortOrder>('desc');
  const filterType = ref<MediaType | null>(null);
  const isLoading = ref(false);

  const folderTypeMap: Record<string, MediaType> = {
    images: 'IMAGE' as MediaType,
    videos: 'VIDEO' as MediaType,
    documents: 'DOCUMENT' as MediaType,
    audio: 'AUDIO' as MediaType,
  };

  const filteredItems = computed(() => {
    let result = [...items.value];

    if (currentFolder.value !== 'root') {
      const typeFilter = folderTypeMap[currentFolder.value];
      if (typeFilter) {
        result = result.filter((item) => item.type === typeFilter);
      }
    }

    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase();
      result = result.filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          item.tags.some((tag) => tag.toLowerCase().includes(query)),
      );
    }

    if (filterType.value) {
      result = result.filter((item) => item.type === filterType.value);
    }

    result.sort((a, b) => {
      let comparison = 0;
      switch (sortBy.value) {
        case 'name':
          comparison = a.name.localeCompare(b.name);
          break;
        case 'date':
          comparison =
            new Date(b.createdAt as string | number | Date).getTime() -
            new Date(a.createdAt as string | number | Date).getTime();
          break;
        case 'size':
          comparison = b.size - a.size;
          break;
        case 'type':
          comparison = a.type.localeCompare(b.type);
          break;
      }
      return sortOrder.value === 'desc' ? comparison : -comparison;
    });

    return result;
  });

  const favoriteItems = computed(() =>
    items.value.filter((item) => item.favorite),
  );

  const recentItems = computed(() =>
    [...items.value]
      .sort(
        (a, b) =>
          new Date(b.createdAt as string | number | Date).getTime() -
          new Date(a.createdAt as string | number | Date).getTime(),
      )
      .slice(0, 10),
  );

  const selectedCount = computed(() => selectedItems.value.size);

  const storageUsed = computed(() =>
    items.value.reduce((acc, item) => acc + item.size, 0),
  );

  const updateFolderCounts = () => {
    folders.value = folders.value.map((folder) => {
      if (folder.id === 'root') {
        return { ...folder, itemCount: items.value.length };
      }
      const targetType = folderTypeMap[folder.id];
      const count = items.value.filter(
        (item) => item.type === targetType,
      ).length;
      return { ...folder, itemCount: count };
    });
  };

  async function fetchMedia() {
    isLoading.value = true;
    try {
      const data = await mediaApi.getAllMedia();
      if (data) {
        items.value = data;
        updateFolderCounts();
      }
    } catch (error) {
      console.error('media store :: fetchMedia error ::', error);
    } finally {
      isLoading.value = false;
    }
  }

  function setCurrentFolder(folderId: string) {
    currentFolder.value = folderId;
    clearSelection();
  }

  function setSearchQuery(query: string) {
    searchQuery.value = query;
  }

  function setViewMode(mode: ViewMode) {
    viewMode.value = mode;
  }

  function setSortBy(sort: SortBy) {
    sortBy.value = sort;
  }

  function setSortOrder(order: SortOrder) {
    sortOrder.value = order;
  }

  function setFilterType(type: MediaType | null) {
    filterType.value = type;
  }

  function selectItem(id: string) {
    selectedItem.value = items.value.find((item) => item.id === id) || null;
  }

  function toggleItemSelection(id: string) {
    if (selectedItems.value.has(id)) {
      selectedItems.value.delete(id);
    } else {
      selectedItems.value.add(id);
    }
    selectedItems.value = new Set(selectedItems.value);
  }

  function selectAllItems() {
    selectedItems.value = new Set(filteredItems.value.map((item) => item.id));
  }

  function clearSelection() {
    selectedItems.value = new Set();
  }

  function toggleFavorite(id: string) {
    const item = items.value.find((i) => i.id === id);
    if (item) {
      item.favorite = !item.favorite;
    }
  }

  async function deleteItems(ids: string[]) {
    const mediaApi = useMediaApi();

    try {
      const deletePromises = ids.map((id) => mediaApi.deleteMedia(id));
      await Promise.all(deletePromises);

      items.value = items.value.filter((item) => !ids.includes(item.id));
      clearSelection();
      updateFolderCounts();

      return true;
    } catch (error) {
      console.error('Failed to delete items from server:', error);
      throw error;
    }
  }

  function addItem(item: Media) {
    items.value.unshift(item);
    updateFolderCounts();
  }
  function renameItem(id: string, newName: string) {
    const item = items.value.find((i) => i.id === id);
    if (item) {
      item.name = newName;
    }
  }

  return {
    items,
    folders,
    currentFolder,
    selectedItems,
    selectedItem,
    searchQuery,
    viewMode,
    sortBy,
    sortOrder,
    filterType,
    isLoading,
    filteredItems,
    favoriteItems,
    recentItems,
    selectedCount,
    storageUsed,
    fetchMedia,
    setCurrentFolder,
    setSearchQuery,
    setViewMode,
    setSortBy,
    setSortOrder,
    setFilterType,
    selectItem,
    toggleItemSelection,
    selectAllItems,
    clearSelection,
    toggleFavorite,
    deleteItems,
    addItem,
    renameItem
  };
});
