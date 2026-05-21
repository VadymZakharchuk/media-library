<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { useForm, useField } from 'vee-validate';
import Dialog from 'primevue/dialog';
import Button from 'primevue/button';
import InputText from 'primevue/inputtext';
import { useConfirm } from 'primevue/useconfirm';
import { useToast } from 'primevue/usetoast';
import { updateProfileSchema } from '@/validation/user.validation';
import { formatValidationError } from '@/utils';
import type { User } from '@/graphql/__generated__/types.ts';

const props = defineProps<{
  visible: boolean;
  user: User | null;
}>();

const emit = defineEmits<{
  'update:visible': [value: boolean];
  'update-profile': [data: { name: string; email: string }];
  'delete-account': [];
}>();

const { t } = useI18n();
const confirm = useConfirm();
const toast = useToast();

const isSubmitting = ref(false);
const serverError = ref<string | null>(null);

const dialogVisible = computed({
  get: () => props.visible,
  set: (value: boolean) => emit('update:visible', value),
});

const { handleSubmit, errors, resetForm } = useForm({
  validationSchema: updateProfileSchema,
});

const { value: name } = useField<string>('name');
const { value: email } = useField<string>('email');

watch(
  () => props.user,
  (newUser) => {
    if (newUser) {
      resetForm({
        values: {
          name: newUser.name || '',
          email: newUser.email || '',
        },
      });
    }
    serverError.value = null;
  },
  { immediate: true },
);

const onSubmit = handleSubmit((values) => {
  try {
    isSubmitting.value = true;
    serverError.value = null;

    emit('update-profile', {
      name: values.name?.trim() || '',
      email: values.email.trim(),
    });

    dialogVisible.value = false;
    toast.add({
      severity: 'success',
      summary: t('user.messages.updated'),
      life: 3000,
    });
  } catch (error: any) {
    console.error('Update profile error:', error);
    serverError.value = error.message || t('user.errors.unknown');
  } finally {
    isSubmitting.value = false;
  }
});

const handleDeleteAccount = () => {
  confirm.require({
    message: t('user.messages.deleteConfirm'),
    header: t('user.messages.deleteHeader'),
    icon: 'pi pi-exclamation-triangle',
    acceptProps: {
      label: t('user.actions.delete'),
      severity: 'danger',
    },
    rejectProps: {
      label: t('user.actions.cancel'),
      severity: 'secondary',
      outlined: true,
    },
    accept: () => {
      emit('delete-account');
      dialogVisible.value = false;
    },
  });
};
</script>

<template>
  <Dialog
    v-model:visible="dialogVisible"
    :header="t('user.title')"
    :modal="true"
    :draggable="false"
    class="w-full max-w-md mx-4"
  >
    <form @submit.prevent="onSubmit" class="flex flex-col gap-4 mt-2">
      <div
        v-if="serverError"
        class="p-3 text-sm text-red-500 bg-red-50 dark:bg-red-950/30 rounded-lg border border-red-200 dark:border-red-900/50"
      >
        {{ serverError }}
      </div>

      <div class="flex flex-col gap-1">
        <label
          for="name"
          class="text-sm font-medium text-surface-700 dark:text-surface-300"
        >
          {{ t('user.nameLabel') }}
        </label>
        <InputText
          id="name"
          v-model="name"
          type="text"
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
          {{ t('user.emailLabel') }}
        </label>
        <InputText
          id="email"
          v-model="email"
          type="email"
          :placeholder="t('user.emailPlaceholder')"
          size="large"
          :invalid="!!errors.email"
        />
        <small class="text-red-500 min-h-[20px] block mt-0.5">
          {{ formatValidationError(t, errors.email) }}
        </small>
      </div>

      <div
        class="flex items-center justify-between gap-3 mt-4 pt-4 border-t border-(--border)"
      >
        <Button
          type="button"
          icon="pi pi-trash"
          :label="t('user.actions.delete')"
          severity="danger"
          text
          class="p-button-danger-text"
          @click="handleDeleteAccount"
        />

        <div class="flex items-center gap-2">
          <Button
            type="button"
            :label="t('user.actions.cancel')"
            severity="secondary"
            outlined
            @click="dialogVisible = false"
          />
          <Button
            type="submit"
            icon="pi pi-check"
            :label="t('user.actions.update')"
            :loading="isSubmitting"
          />
        </div>
      </div>
    </form>
  </Dialog>
</template>

<style scoped>
</style>
