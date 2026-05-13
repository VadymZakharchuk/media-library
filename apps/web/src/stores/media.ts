import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface MediaItem {
  id: string
  name: string
  type: 'image' | 'video' | 'document' | 'audio'
  size: number
  url: string
  thumbnail?: string
  createdAt: Date
  modifiedAt: Date
  folder: string
  tags: string[]
  favorite: boolean
}

export interface Folder {
  id: string
  name: string
  parentId: string | null
  itemCount: number
  icon: string
}

export type ViewMode = 'grid' | 'list'
export type SortBy = 'name' | 'date' | 'size' | 'type'
export type SortOrder = 'asc' | 'desc'


const sampleMedia: MediaItem[] = [
  {
    id: '1',
    name: 'Hero Banner.jpg',
    type: 'image',
    size: 2457600,
    url: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=800',
    thumbnail:
      'https://images.unsplash.com/photo-1557683316-973673baf926?w=200',
    createdAt: new Date('2024-01-15'),
    modifiedAt: new Date('2024-01-15'),
    folder: 'root',
    tags: ['banner', 'hero'],
    favorite: true,
  },
  {
    id: '2',
    name: 'Product Shot.png',
    type: 'image',
    size: 1843200,
    url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
    thumbnail:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200',
    createdAt: new Date('2024-01-20'),
    modifiedAt: new Date('2024-01-21'),
    folder: 'root',
    tags: ['product'],
    favorite: false,
  },
  {
    id: '3',
    name: 'Team Meeting.mp4',
    type: 'video',
    size: 52428800,
    url: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=800',
    thumbnail:
      'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=200',
    createdAt: new Date('2024-02-01'),
    modifiedAt: new Date('2024-02-01'),
    folder: 'root',
    tags: ['meeting', 'team'],
    favorite: false,
  },
  {
    id: '4',
    name: 'Q4 Report.pdf',
    type: 'document',
    size: 1048576,
    url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800',
    thumbnail:
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200',
    createdAt: new Date('2024-02-10'),
    modifiedAt: new Date('2024-02-12'),
    folder: 'root',
    tags: ['report', 'q4'],
    favorite: true,
  },
  {
    id: '5',
    name: 'Brand Guidelines.pdf',
    type: 'document',
    size: 3145728,
    url: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800',
    thumbnail:
      'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=200',
    createdAt: new Date('2024-02-15'),
    modifiedAt: new Date('2024-02-15'),
    folder: 'root',
    tags: ['brand', 'guidelines'],
    favorite: false,
  },
  {
    id: '6',
    name: 'Podcast Episode.mp3',
    type: 'audio',
    size: 15728640,
    url: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=800',
    thumbnail:
      'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=200',
    createdAt: new Date('2024-02-20'),
    modifiedAt: new Date('2024-02-20'),
    folder: 'root',
    tags: ['podcast'],
    favorite: false,
  },
  {
    id: '7',
    name: 'Office Interior.jpg',
    type: 'image',
    size: 3072000,
    url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
    thumbnail:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=200',
    createdAt: new Date('2024-02-25'),
    modifiedAt: new Date('2024-02-25'),
    folder: 'root',
    tags: ['office', 'interior'],
    favorite: true,
  },
  {
    id: '8',
    name: 'Logo Design.png',
    type: 'image',
    size: 512000,
    url: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=800',
    thumbnail:
      'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=200',
    createdAt: new Date('2024-03-01'),
    modifiedAt: new Date('2024-03-02'),
    folder: 'root',
    tags: ['logo', 'design'],
    favorite: false,
  },
  {
    id: '9',
    name: 'Presentation.mp4',
    type: 'video',
    size: 78643200,
    url: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800',
    thumbnail:
      'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=200',
    createdAt: new Date('2024-03-05'),
    modifiedAt: new Date('2024-03-05'),
    folder: 'root',
    tags: ['presentation'],
    favorite: false,
  },
  {
    id: '10',
    name: 'Contract Template.pdf',
    type: 'document',
    size: 524288,
    url: 'https://images.unsplash.com/photo-1568667256549-094345857637?w=800',
    thumbnail:
      'https://images.unsplash.com/photo-1568667256549-094345857637?w=200',
    createdAt: new Date('2024-03-10'),
    modifiedAt: new Date('2024-03-10'),
    folder: 'root',
    tags: ['contract', 'template'],
    favorite: false,
  },
  {
    id: '11',
    name: 'Nature Background.jpg',
    type: 'image',
    size: 4194304,
    url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800',
    thumbnail:
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=200',
    createdAt: new Date('2024-03-15'),
    modifiedAt: new Date('2024-03-15'),
    folder: 'root',
    tags: ['nature', 'background'],
    favorite: false,
  },
  {
    id: '12',
    name: 'Interview Recording.mp3',
    type: 'audio',
    size: 20971520,
    url: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=800',
    thumbnail:
      'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=200',
    createdAt: new Date('2024-03-20'),
    modifiedAt: new Date('2024-03-20'),
    folder: 'root',
    tags: ['interview', 'recording'],
    favorite: false,
  },
];

const sampleFolders: Folder[] = [
  { id: 'root', name: 'All Files', parentId: null, itemCount: 12, icon: 'pi-folder' },
  { id: 'images', name: 'Images', parentId: 'root', itemCount: 5, icon: 'pi-image' },
  { id: 'videos', name: 'Videos', parentId: 'root', itemCount: 2, icon: 'pi-video' },
  { id: 'documents', name: 'Documents', parentId: 'root', itemCount: 3, icon: 'pi-file' },
  { id: 'audio', name: 'Audio', parentId: 'root', itemCount: 2, icon: 'pi-volume-up' }
]

export const useMediaStore = defineStore('media', () => {
  // State
  const items = ref<MediaItem[]>(sampleMedia)
  const folders = ref<Folder[]>(sampleFolders)
  const currentFolder = ref<string>('root')
  const selectedItems = ref<Set<string>>(new Set())
  const selectedItem = ref<MediaItem | null>(null)
  const searchQuery = ref('')
  const viewMode = ref<ViewMode>('grid')
  const sortBy = ref<SortBy>('date')
  const sortOrder = ref<SortOrder>('desc')
  const filterType = ref<string | null>(null)
  const isLoading = ref(false)

  // Getters
  const filteredItems = computed(() => {
    let result = [...items.value]

    // Filter by folder
    if (currentFolder.value !== 'root') {
      const folderTypeMap: Record<string, string> = {
        images: 'image',
        videos: 'video',
        documents: 'document',
        audio: 'audio'
      }
      const typeFilter = folderTypeMap[currentFolder.value]
      if (typeFilter) {
        result = result.filter(item => item.type === typeFilter)
      }
    }

    // Filter by search
    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase()
      result = result.filter(item =>
        item.name.toLowerCase().includes(query) ||
        item.tags.some(tag => tag.toLowerCase().includes(query))
      )
    }

    // Filter by type
    if (filterType.value) {
      result = result.filter(item => item.type === filterType.value)
    }

    // Sort
    result.sort((a, b) => {
      let comparison = 0
      switch (sortBy.value) {
        case 'name':
          comparison = a.name.localeCompare(b.name)
          break
        case 'date':
          comparison = new Date(b.modifiedAt).getTime() - new Date(a.modifiedAt).getTime()
          break
        case 'size':
          comparison = b.size - a.size
          break
        case 'type':
          comparison = a.type.localeCompare(b.type)
          break
      }
      return sortOrder.value === 'desc' ? comparison : -comparison
    })

    return result
  })

  const favoriteItems = computed(() => 
    items.value.filter(item => item.favorite)
  )

  const recentItems = computed(() => 
    [...items.value]
      .sort((a, b) => new Date(b.modifiedAt).getTime() - new Date(a.modifiedAt).getTime())
      .slice(0, 10)
  )

  const selectedCount = computed(() => selectedItems.value.size)

  const storageUsed = computed(() => 
    items.value.reduce((acc, item) => acc + item.size, 0)
  )

  // Actions
  function setCurrentFolder(folderId: string) {
    currentFolder.value = folderId
    clearSelection()
  }

  function setSearchQuery(query: string) {
    searchQuery.value = query
  }

  function setViewMode(mode: ViewMode) {
    viewMode.value = mode
  }

  function setSortBy(sort: SortBy) {
    sortBy.value = sort
  }

  function setSortOrder(order: SortOrder) {
    sortOrder.value = order
  }

  function setFilterType(type: string | null) {
    filterType.value = type
  }

  function selectItem(id: string) {
    selectedItem.value = items.value.find(item => item.id === id) || null
  }

  function toggleItemSelection(id: string) {
    if (selectedItems.value.has(id)) {
      selectedItems.value.delete(id)
    } else {
      selectedItems.value.add(id)
    }
    selectedItems.value = new Set(selectedItems.value)
  }

  function selectAllItems() {
    selectedItems.value = new Set(filteredItems.value.map(item => item.id))
  }

  function clearSelection() {
    selectedItems.value = new Set()
  }

  function toggleFavorite(id: string) {
    const item = items.value.find(i => i.id === id)
    if (item) {
      item.favorite = !item.favorite
    }
  }

  function deleteItems(ids: string[]) {
    items.value = items.value.filter(item => !ids.includes(item.id))
    clearSelection()
  }

  function addItem(item: MediaItem) {
    items.value.unshift(item)
  }

  function renameItem(id: string, newName: string) {
    const item = items.value.find(i => i.id === id)
    if (item) {
      item.name = newName
      item.modifiedAt = new Date()
    }
  }

  function updateTags(id: string, tags: string[]) {
    const item = items.value.find(i => i.id === id)
    if (item) {
      item.tags = tags
      item.modifiedAt = new Date()
    }
  }

  return {
    // State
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
    // Getters
    filteredItems,
    favoriteItems,
    recentItems,
    selectedCount,
    storageUsed,
    // Actions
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
    renameItem,
    updateTags
  }
})
