import * as yup from 'yup';

export const loginSchema = yup.object({
  email: yup
    .string()
    .required('validation.required')
    .email('validation.invalidEmail'),
  password: yup
    .string()
    .required('validation.required')
    .min(6, ({ min }) =>
      JSON.stringify({ key: 'validation.minPassword', values: { min } }),
    ),
});

export const registerSchema = yup.object({
  name: yup
    .string()
    .required('validation.required')
    .min(2, ({ min }) =>
      JSON.stringify({ key: 'validation.minName', values: { min } }),
    ),
  email: yup
    .string()
    .required('validation.required')
    .email('validation.invalidEmail'),
  password: yup
    .string()
    .required('validation.required')
    .min(6, ({ min }) =>
      JSON.stringify({ key: 'validation.minPassword', values: { min } }),
    ),
});
