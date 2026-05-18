<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import RegisterForm from '../components/auth/RegisterForm.vue';

const { t } = useI18n();
</script>

<template>
  <div
    class="flex items-center justify-center min-h-screen bg-surface-50 dark:bg-surface-950 px-4"
  >
    <div
      class="w-full max-w-md p-8 bg-surface-0 dark:bg-surface-900 rounded-xl shadow-lg border border-surface-200 dark:border-surface-800"
    >
      <div class="text-center mb-8">
        <h2
          class="text-3xl font-bold text-surface-900 dark:text-surface-0 mb-2"
        >
          {{ t('auth.submitRegister') }}
        </h2>
        <p class="text-sm text-surface-500 dark:text-surface-400">
          {{ t('auth.namePlaceholder') }}
        </p>
      </div>

      <RegisterForm />

      <div
        class="text-center mt-6 text-sm text-surface-600 dark:text-surface-400"
      >
        <span>{{ t('auth.hasAccount') }} </span>
        <router-link
          to="/login"
          class="font-semibold text-primary-600 hover:text-primary-500 underline ml-2"
        >
          {{ t('auth.loginLink') }}
        </router-link>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
