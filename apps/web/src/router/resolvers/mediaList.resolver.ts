import { NavigationGuardNext, RouteLocationNormalized } from 'vue-router';
import { useMediaStore } from '@/stores';

export async function mediaListResolver(
  _to: RouteLocationNormalized,
  _from: RouteLocationNormalized,
  next: NavigationGuardNext,
) {
  const mediaStore = useMediaStore();

  try {
    await mediaStore.fetchMedia();
    next();
  } catch (error) {
    console.error('Error in mediaHomeResolver:', error);
    next();
  }
}
