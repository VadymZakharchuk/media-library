<script setup lang="ts">
import { ref, computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';
import Button from 'primevue/button';
import TieredMenu from 'primevue/tieredmenu';
import { useAuthStore } from '@/stores/auth.ts';
import UserProfileDialog from '@/components/UserProfileDialog.vue';

const { t } = useI18n();
const router = useRouter();
const authStore = useAuthStore();

const userMenu = ref<InstanceType<typeof TieredMenu> | null>(null);
const isProfileOpen = ref(false);

const currentUser = computed(() => authStore.user || null);
const isAuthenticated = computed(() => !!authStore.user);

const menuItems = computed(() => [
  {
    label: t('auth.profile', 'Profile'),
    icon: 'pi pi-user',
    command: () => {
      isProfileOpen.value = true;
    },
  },
  {
    separator: true,
  },
  {
    label: t('auth.logout', 'Logout'),
    icon: 'pi pi-sign-out',
    command: () => {
      authStore.logout();
      router.push('/login');
    },
  },
]);

const toggleMenu = (event: Event) => {
  userMenu.value?.toggle(event);
};

const handleLoginRedirect = () => {
  router.push('/login');
};

const handleUpdateProfile = async (data: { name: string; email: string }) => {
  try {
    await authStore.updateProfile(data.name, data.email);
  } catch (error) {
    throw error;
  }
};

const handleDeleteAccount = async () => {
  try {
    await authStore.deleteAccount();
    await router.push('/login');
  } catch (error) {
    throw error;
  }
};
</script>

<template>
  <div class="flex items-center">
    <Button
      v-if="!isAuthenticated"
      :label="t('auth.submitLogin', 'Sign In')"
      icon="pi pi-sign-in"
      severity="secondary"
      size="small"
      @click="handleLoginRedirect"
    />

    <div v-else>
      <Button
        icon="pi pi-user"
        severity="secondary"
        size="small"
        rounded
        aria-haspopup="true"
        aria-controls="tiered_user_menu"
        @click="toggleMenu"
      />
      <TieredMenu
        id="tiered_user_menu"
        ref="userMenu"
        :model="menuItems"
        popup
      />
    </div>

    <UserProfileDialog
      v-model:visible="isProfileOpen"
      :user="currentUser"
      @update-profile="handleUpdateProfile"
      @delete-account="handleDeleteAccount"
    />
  </div>
</template>

<style scoped></style>
