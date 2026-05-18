<script setup lang="ts">
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';
import { useForm, useField } from 'vee-validate';
import InputText from 'primevue/inputtext';
import Password from 'primevue/password';
import Button from 'primevue/button';
import { useAuthStore } from '@/stores';
import { loginSchema } from '@/validation/auth.validation';
import { formatValidationError } from '@/utils';

const { t } = useI18n();
const router = useRouter();
const authStore = useAuthStore();

const isSubmitting = ref(false);
const loginError = ref<string | null>(null);

const { handleSubmit, errors } = useForm({
  validationSchema: loginSchema,
});

const { value: email } = useField<string>('email');
const { value: password } = useField<string>('password');

const onSubmit = handleSubmit(async (values) => {
  try {
    isSubmitting.value = true;
    loginError.value = null;

    await authStore.login(values.email, values.password);
    await router.push('/');
  } catch (error: any) {
    console.error('Login form error:', error);
    loginError.value = error.message || t('auth.unknownError');
  } finally {
    isSubmitting.value = false;
  }
});
</script>

<template>
  <form @submit.prevent="onSubmit" class="flex flex-col gap-4">
    <div
      v-if="loginError"
      class="p-3 text-sm text-red-500 bg-red-50 dark:bg-red-950/30 rounded-lg border border-red-200 dark:border-red-900/50"
    >
      {{ loginError }}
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
        :feedback="false"
        :invalid="!!errors.password"
        fluid
      />
      <small class="text-red-500 min-h-[20px] block mt-0.5">
        {{ formatValidationError(t, errors.password) }}
      </small>
    </div>

    <Button
      type="submit"
      :label="t('auth.submitLogin')"
      size="large"
      class="mt-2"
      :loading="isSubmitting"
    />
  </form>
</template>
