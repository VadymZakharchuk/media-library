import { MenuItem } from 'primevue/menuitem';
import type { Media } from '@/graphql/__generated__/types.ts';

interface MenuCallbacks {
  onPreview: () => void;
  onDownload: () => void;
  onToggleFavorite: () => void;
  onCopyLink: () => void;
  onRename: () => void;
  onDelete: () => void;
}

export const getContextMenuItemsConfig = (
  t: (key: string) => string,
  item: Media | null,
  actions: MenuCallbacks,
): MenuItem[] => [
  {
    label: t('media.actions.preview'),
    icon: 'pi pi-eye',
    command: actions.onPreview,
  },
  {
    label: t('media.actions.download'),
    icon: 'pi pi-download',
    command: actions.onDownload,
  },
  {
    separator: true,
  },
  {
    label: item?.favorite
      ? t('media.actions.removeFromFavorites')
      : t('media.actions.addToFavorites'),
    icon: item?.favorite ? 'pi pi-star-fill' : 'pi pi-star',
    command: actions.onToggleFavorite,
  },
  {
    label: t('media.actions.copyLink'),
    icon: 'pi pi-link',
    command: actions.onCopyLink,
  },
  {
    separator: true,
  },
  {
    label: t('media.actions.rename'),
    icon: 'pi pi-pencil',
    command: actions.onRename,
  },
  {
    label: t('media.actions.delete'),
    icon: 'pi pi-trash',
    class: 'text-red-500',
    command: actions.onDelete,
  },
];
