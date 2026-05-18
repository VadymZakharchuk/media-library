<script setup lang="ts">
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useForm, useField } from 'vee-validate';
import { useRouter } from 'vue-router';
import InputText from 'primevue/inputtext';
import Password from 'primevue/password';
import Button from 'primevue/button';
import { registerSchema } from '@/validation/auth.validation';
import { formatValidationError } from '@/utils';
import { useAuthStore } from '@/stores';

const { t } = useI18n();
const router = useRouter();
const authStore = useAuthStore();

const isSubmitting = ref(false);
const apiError = ref<string | null>(null);

const { handleSubmit, errors } = useForm({
  validationSchema: registerSchema,
});

const { value: name } = useField<string>('name');
const { value: email } = useField<string>('email');
const { value: password } = useField<string>('password');

const onSubmit = handleSubmit(async (values) => {
  isSubmitting.value = true;
  apiError.value = null;

  try {
    await authStore.register(values.email, values.password, values.name);
    await router.push('/');
  } catch (error: any) {
    apiError.value =
      error?.graphQLErrors?.[0]?.message ||
      error?.message ||
      t('auth.unknownError');
    console.error('Registration failed:', error);
  } finally {
    isSubmitting.value = false;
  }
});
</script>

<template>
  <form @submit.prevent="onSubmit" class="flex flex-col gap-4">
    <div
      v-if="apiError"
      class="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm dark:bg-red-950/30 dark:border-red-900/50 dark:text-red-400"
    >
      {{ apiError }}
    </div>

    <div class="flex flex-col gap-1">
      <label
        for="name"
        class="text-sm font-medium text-surface-700 dark:text-surface-300"
      >
        {{ t('auth.nameLabel') }}
      </label>
      <InputText
        id="name"
        v-model="name"
        type="text"
        :placeholder="t('auth.namePlaceholder')"
        size="large"
        :invalid="!!errors.name"
      />
      <small class="text-red-500 min-h-[20px] block mt-0.5">
        {{ formatValidationError(t, errors.name) }}
      </small>
    </div>

    <div class="flex flex-col gap-1">
      <label
        for="email"
        class="text-sm font-medium text-surface-700 dark:text-surface-300"
      >
        {{ t('auth.emailLabel') }}
      </label>
      <InputText
        id="email"
        v-model="email"
        type="email"
        :placeholder="t('auth.emailPlaceholder')"
        size="large"
        :invalid="!!errors.email"
      />
      <small class="text-red-500 min-h-[20px] block mt-0.5">
        {{ formatValidationError(t, errors.email) }}
      </small>
    </div>

    <div class="flex flex-col gap-1">
      <label
        for="password"
        class="text-sm font-medium text-surface-700 dark:text-surface-300"
      >
        {{ t('auth.passwordLabel') }}
      </label>
      <Password
        id="password"
        v-model="password"
        :placeholder="t('auth.passwordPlaceholder')"
        size="large"
        :toggleMask="true"
        :feedback="true"
        :invalid="!!errors.password"
        fluid
      />
      <small class="text-red-500 min-h-[20px] block mt-0.5">
        {{ formatValidationError(t, errors.password) }}
      </small>
    </div>

    <Button
      type="submit"
      :label="t('auth.submitRegister')"
      size="large"
      class="mt-2"
      :loading="isSubmitting"
    />
  </form>
</template>

<style scoped></style>
