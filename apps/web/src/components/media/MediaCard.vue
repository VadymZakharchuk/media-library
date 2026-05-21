<script setup lang="ts">
import { computed } from 'vue';
import Checkbox from 'primevue/checkbox';
import Button from 'primevue/button';
import Image from 'primevue/image';
import { formatBytes, getMediaUrl } from '@/utils';
import type { Media } from '@/graphql/__generated__/types.ts';

const props = defineProps<{
  item: Media;
  selected: boolean;
}>();

const emit = defineEmits<{
  'open-preview': [];
  toggleSelect: [];
  contextMenu: [event: MouseEvent];
  toggleFavorite: [];
}>();

const thumbnail = computed(() => {
  if (props.item.type === 'IMAGE') return getMediaUrl(props.item.url);
  return null;
});

const typeConfig = computed(() => {
  switch (props.item.type) {
    case 'IMAGE':
      return { icon: 'pi-image', color: 'bg-blue-500/20 text-blue-400' };
    case 'VIDEO':
      return { icon: 'pi-video', color: 'bg-purple-500/20 text-purple-400' };
    case 'DOCUMENT':
      return { icon: 'pi-file-pdf', color: 'bg-orange-500/20 text-orange-400' };
    case 'AUDIO':
      return { icon: 'pi-volume-up', color: 'bg-green-500/20 text-green-400' };
    default:
      return { icon: 'pi-file', color: 'bg-gray-500/20 text-gray-400' };
  }
});

const handleClick = (e: MouseEvent) => {
  const target = e.target as HTMLElement;
  if (target.closest('.checkbox-area') || target.closest('.favorite-btn'))
    return;
  emit('open-preview');
};

const handleContextMenu = (e: MouseEvent) => {
  e.preventDefault();
  emit('contextMenu', e);
};
</script>

<template>
  <div
    class="group relative rounded-xl overflow-hidden cursor-pointer bg-(--card) border border-(--border) hover:border-(--accent) transition-all"
    :class="{ 'ring-2 ring-(--accent) border-(--accent)': selected }"
    @click="handleClick"
    @contextmenu="handleContextMenu"
  >
    <div class="aspect-square relative bg-(--muted)">
      <Image
        v-if="thumbnail"
        :src="thumbnail"
        :alt="item.name"
        class="absolute inset-0 w-full h-full object-cover"
        image-class="w-full h-full object-cover"
      />
      <div
        v-else
        class="w-full h-full flex items-center justify-center"
        :class="typeConfig.color"
      >
        <i :class="['pi', typeConfig.icon, 'text-4xl']" />
      </div>

      <div
        class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
      >
        <Button
          icon="pi pi-eye"
          rounded
          severity="secondary"
          class="bg-white/20 hover:bg-white/30 border-none text-white h-10 w-10"
          v-tooltip.top="'Preview'"
          @click.stop="emit('open-preview')"
        />
      </div>

      <div
        class="checkbox-area absolute top-2 left-2 transition-opacity"
        :class="selected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'"
      >
        <div
          class="w-6 h-6 rounded bg-black/50 flex items-center justify-center"
          @click.prevent.stop="emit('toggleSelect')"
        >
          <Checkbox
            :model-value="selected"
            binary
            class="scale-75 pointer-events-none"
          />
        </div>
      </div>

      <button
        v-if="item.favorite"
        type="button"
        class="favorite-btn absolute top-2 right-2 w-6 h-6 flex items-center justify-center text-yellow-400"
        @click.stop="emit('toggleFavorite')"
      >
        <i class="pi pi-star-fill text-sm" />
      </button>

      <div
        class="absolute bottom-2 right-2 px-2 py-0.5 rounded text-[10px] font-bold tracking-wider"
        :class="typeConfig.color"
      >
        {{ item.type.toUpperCase() }}
      </div>
    </div>

    <div class="p-3">
      <h4
        class="text-sm font-medium text-(--foreground) truncate"
        :title="item.name"
      >
        {{ item.name }}
      </h4>
      <div
        class="flex items-center justify-between mt-1 text-xs text-(--muted-foreground) whitespace-nowrap min-w-0 gap-2"
      >
        <span class="truncate">{{ formatBytes(item.size) }}</span>
        <span class="flex-shrink-0">{{
          new Date(item.createdAt as any).toLocaleDateString()
        }}</span>
      </div>
    </div>
  </div>
</template>
