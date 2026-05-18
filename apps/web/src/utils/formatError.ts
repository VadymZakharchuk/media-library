export const formatValidationError = (
  t: (key: string, named?: Record<string, any>) => string,
  errorKey: string | undefined,
): string => {
  if (!errorKey) return '';

  if (errorKey.startsWith('{')) {
    try {
      const parsed = JSON.parse(errorKey);
      return t(parsed.key, parsed.values);
    } catch {
      return t(errorKey);
    }
  }

  return t(errorKey);
};
