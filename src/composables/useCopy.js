import {toastVariants, useNotify} from './useNotify';

export function useCopy() {
  const {showToast} = useNotify();

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      showToast('Success', 'Copied to clipboard', toastVariants.SUCCESS);
    } catch (err) {
      showToast('Error', `Error copying to clipboard ${err}`, toastVariants.ERROR);
    }
  }

  return {copy};
}
