import {useToast} from 'bootstrap-vue-next';

export const toastVariants = {
  SUCCESS: 'success',
  ERROR: 'danger',
  WARNING: 'warning',
};

export function useNotify() {
  const toast = useToast();

  function showToast(title, message, variant) {
    toast.create({
      title,
      body: message,
      // Light, Bootstrap-Vue-2-like look instead of a solid coloured toast
      headerClass: `bg-${variant}-subtle text-${variant}-emphasis`,
      toastClass: `bg-${variant}-subtle text-${variant}-emphasis border-${variant}-subtle`,
      noProgress: true,
      modelValue: 3000,
      position: 'top-end',
    });
  }

  return {showToast};
}
