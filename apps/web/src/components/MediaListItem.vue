<script setup lang="ts">
import { computed } from 'vue';
import Checkbox from 'primevue/checkbox';
import Image from 'primevue/image';
import Chip from 'primevue/chip';
import { formatBytes, formatDate } from '@/utils';
import type { MediaItem } from '@/stores/media';

const props = defineProps<{
  item: MediaItem;
  selected: boolean;
}>();

const emit = defineEmits<{
  click: [];
  toggleSelect: [];
  contextMenu: [event: MouseEvent];
  toggleFavorite: [];
}>();

const thumbnail = computed(() => {
  if (props.item.thumbnail) return props.item.thumbnail;
  if (props.item.type === 'image') return props.item.url;
  return null;
});

const typeConfig = computed(() => {
  switch (props.item.type) {
    case 'image':
      return { icon: 'pi-image', color: 'text-blue-400' };
    case 'video':
      return { icon: 'pi-video', color: 'text-purple-400' };
    case 'document':
      return { icon: 'pi-file-pdf', color: 'text-orange-400' };
    case 'audio':
      return { icon: 'pi-volume-up', color: 'text-green-400' };
    default:
      return { icon: 'pi-file', color: 'text-gray-400' };
  }
});

const handleContextMenu = (e: MouseEvent) => {
  e.preventDefault();
  emit('contextMenu', e);
};

const handleClick = (e: MouseEvent) => {
  const target = e.target as HTMLElement;
  if (target.closest('.checkbox-area') || target.closest('.action-btn')) return;
  emit('click');
};
</script>

<template>
  <div
    class="group grid grid-cols-[1fr_120px_120px_100px_40px] gap-4 items-center px-4 py-2 rounded-lg cursor-pointer hover:bg-(--muted) transition-colors"
    :class="{ 'bg-(--accent)/10': selected }"
    @click="handleClick"
    @contextmenu="handleContextMenu"
  >
    <div class="flex items-center gap-3 min-w-0">
      <div
        class="checkbox-area flex items-center"
        @click.stop="emit('toggleSelect')"
      >
        <Checkbox :model-value="selected" binary />
      </div>

      <div
        class="w-10 h-10 rounded-lg overflow-hidden shrink-0 bg-(--muted) flex items-center justify-center"
      >
        <Image
          v-if="thumbnail"
          :src="thumbnail"
          :alt="item.name"
          class="w-full h-full object-cover"
        />
        <i
          v-else
          :class="['pi', typeConfig.icon, typeConfig.color, 'text-lg']"
        />
      </div>

      <div class="min-w-0 flex-1">
        <div class="flex items-center gap-2">
          <span class="text-sm text-(--foreground) font-medium truncate">
            {{ item.name }}
          </span>
          <i
            v-if="item.favorite"
            class="pi pi-star-fill text-yellow-400 text-[10px]"
          />
        </div>
        <div v-if="item.tags.length" class="flex gap-1 mt-0.5">
          <span v-for="tag in item.tags" :key="tag">
            <Chip>
              <span class="text-[10px] leading-none font-medium">
                {{ tag }}
              </span>
            </Chip>
          </span>
        </div>
      </div>
    </div>

    <div class="text-xs text-(--muted-foreground)">
      {{ formatBytes(item.size) }}
    </div>

    <div class="text-xs text-(--muted-foreground)">
      {{ formatDate(item.modifiedAt) }}
    </div>

    <div class="flex items-center gap-2">
      <i :class="['pi', typeConfig.icon, typeConfig.color, 'text-xs']" />
      <span class="text-xs text-(--muted-foreground) capitalize">{{
        item.type
      }}</span>
    </div>

    <div
      class="flex items-center justify-end opacity-0 group-hover:opacity-100 transition-opacity"
    >
      <button
        type="button"
        class="action-btn w-8 h-8 rounded-full flex items-center justify-center text-(--muted-foreground) hover:text-(--foreground) hover:bg-(--border) transition-colors"
        v-tooltip.left="
          item.favorite ? 'Remove from favorites' : 'Add to favorites'
        "
        @click.stop="emit('toggleFavorite')"
      >
        <i
          :class="[
            'pi',
            item.favorite ? 'pi-star-fill text-yellow-400' : 'pi-star',
          ]"
        />
      </button>
    </div>
  </div>
</template>
