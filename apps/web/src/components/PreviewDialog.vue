<script setup lang="ts">
import { computed, ref, watch, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import Dialog from 'primevue/dialog';
import Button from 'primevue/button';
import Chip from 'primevue/chip';
import Image from 'primevue/image';
import { useToast } from 'primevue/usetoast';
import { useMediaStore } from '@/stores/media';
import { formatBytes, formatDate, getMediaUrl } from '@/utils';

const props = defineProps<{
  visible: boolean;
}>();

const emit = defineEmits<{
  'update:visible': [value: boolean];
}>();

const { t } = useI18n();
const mediaStore = useMediaStore();
const toast = useToast();

const videoPlayer = ref<HTMLVideoElement | null>(null);
const audioPlayer = ref<HTMLAudioElement | null>(null);

const dialogVisible = computed({
  get: () => props.visible,
  set: (value: boolean) => emit('update:visible', value),
});

const item = computed(() => mediaStore.selectedItem);

const typeConfig = computed(() => {
  if (!item.value)
    return { icon: 'pi-file', color: 'bg-gray-500/20 text-gray-400' };
  switch (item.value.type) {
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

watch(
  () => item.value?.id,
  async () => {
    await nextTick();
    if (videoPlayer.value) {
      videoPlayer.value.load();
    }
    if (audioPlayer.value) {
      audioPlayer.value.load();
    }
  },
);

const parseDate = (dateValue: unknown): Date => {
  if (dateValue instanceof Date) return dateValue;
  if (typeof dateValue === 'string' || typeof dateValue === 'number')
    return new Date(dateValue);
  return new Date();
};

const handleDownload = () => {
  if (!item.value) return;
  const link = document.createElement('a');
  link.href = item.value.url;
  link.download = item.value.name;
  link.click();
  toast.add({
    severity: 'success',
    summary: t('media.messages.downloadStarted'),
    detail: item.value.name,
    life: 3000,
  });
};

const handleCopyLink = () => {
  if (!item.value) return;
  navigator.clipboard.writeText(item.value.url);
  toast.add({
    severity: 'success',
    summary: t('media.messages.linkCopied'),
    detail: t('media.messages.urlCopied'),
    life: 3000,
  });
};

const handleToggleFavorite = () => {
  if (!item.value) return;
  mediaStore.toggleFavorite(item.value.id);
  const message = item.value.favorite
    ? t('media.actions.removeFromFavorites')
    : t('media.actions.addToFavorites');
  toast.add({ severity: 'success', summary: message, life: 3000 });
};

const handleDelete = () => {
  if (!item.value) return;
  mediaStore.deleteItems([item.value.id]);
  dialogVisible.value = false;
  toast.add({
    severity: 'success',
    summary: t('media.actions.delete'),
    detail: item.value.name,
    life: 3000,
  });
};
</script>

<template>
  <Dialog
    v-model:visible="dialogVisible"
    :header="item?.name || t('media.actions.preview')"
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
            v-if="item.type === 'IMAGE'"
            :src="getMediaUrl(item.url)"
            :alt="item.name"
            preview
            class="max-w-full max-h-full object-contain"
          />

          <video
            v-else-if="item.type === 'VIDEO'"
            ref="videoPlayer"
            :key="item.id"
            :src="item.url"
            controls
            preload="metadata"
            class="max-w-full max-h-full"
          >
            {{ t('media.preview.videoNotSupported') }}
          </video>

          <div v-else-if="item.type === 'AUDIO'" class="text-center p-8 w-full">
            <div
              class="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center"
            >
              <i class="pi pi-volume-up text-4xl text-green-400" />
            </div>
            <audio
              ref="audioPlayer"
              :key="item.id"
              :src="item.url"
              controls
              preload="metadata"
              class="w-full max-w-md mx-auto"
            >
              {{ t('media.preview.audioNotSupported') }}
            </audio>
          </div>

          <div v-else class="text-center p-8">
            <div
              class="w-20 h-20 mx-auto mb-4 rounded-xl flex items-center justify-center"
              :class="typeConfig.color"
            >
              <i :class="['pi', typeConfig.icon, 'text-4xl']" />
            </div>
            <p class="text-(--muted-foreground) mb-4">
              {{ t('media.preview.notAvailable') }}
            </p>
            <Button
              :label="t('media.actions.downloadToView')"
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
              {{ t('media.preview.fileInfo') }}
            </h4>
            <dl class="space-y-3">
              <div>
                <dt class="text-[11px] text-(--muted-foreground)">
                  {{ t('media.preview.name') }}
                </dt>
                <dd class="text-sm text-(--foreground) font-medium break-all">
                  {{ item.name }}
                </dd>
              </div>
              <div class="flex justify-between border-b border-(--border) pb-2">
                <dt class="text-xs text-(--muted-foreground)">
                  {{ t('media.preview.type') }}
                </dt>
                <dd class="text-xs text-(--foreground) font-medium capitalize">
                  {{ item.type.toLowerCase() }}
                </dd>
              </div>
              <div class="flex justify-between border-b border-(--border) pb-2">
                <dt class="text-xs text-(--muted-foreground)">
                  {{ t('media.preview.size') }}
                </dt>
                <dd class="text-xs text-(--foreground) font-medium">
                  {{ formatBytes(item.size) }}
                </dd>
              </div>
              <div v-if="item.createdAt">
                <dt class="text-[11px] text-(--muted-foreground)">
                  {{ t('media.preview.created') }}
                </dt>
                <dd class="text-xs text-(--foreground)">
                  {{ formatDate(parseDate(item.createdAt)) }}
                </dd>
              </div>
              <div v-if="item.updatedAt">
                <dt class="text-[11px] text-(--muted-foreground)">
                  {{ t('media.preview.modified') }}
                </dt>
                <dd class="text-xs text-(--foreground)">
                  {{ formatDate(parseDate(item.updatedAt)) }}
                </dd>
              </div>
            </dl>
          </section>

          <section v-if="item.tags && item.tags.length">
            <h4
              class="text-[10px] font-bold text-(--muted-foreground) uppercase tracking-widest mb-3"
            >
              {{ t('media.preview.tags') }}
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
              {{ t('media.preview.actions') }}
            </h4>
            <div class="grid grid-cols-1 gap-2">
              <Button
                icon="pi pi-download"
                :label="t('media.actions.download')"
                severity="secondary"
                size="small"
                class="justify-start h-9"
                @click="handleDownload"
              />
              <Button
                icon="pi pi-link"
                :label="t('media.actions.copyLink')"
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
                  item.favorite
                    ? t('media.actions.removeFromFavorites')
                    : t('media.actions.addToFavorites')
                "
                severity="secondary"
                size="small"
                class="justify-start h-9"
                @click="handleToggleFavorite"
              />
              <Button
                icon="pi pi-trash"
                :label="t('media.actions.delete')"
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
