import * as yup from 'yup';

export const updateProfileSchema = yup.object({
  name: yup
    .string()
    .trim()
    .min(3, 'validation.minName')
    .max(50, 'validation.maxName')
    .optional()
    .nullable(),
  email: yup
    .string()
    .trim()
    .required('validation.required')
    .email('validation.invalidEmail'),
});

export type UpdateProfileInput = yup.InferType<typeof updateProfileSchema>;
