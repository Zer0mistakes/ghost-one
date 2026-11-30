import { useStore } from '../context/StoreContext';

export function useT() {
  const { lang } = useStore();
  return <T,>(ru: T, en: T): T => (lang === 'en' ? en : ru);
}
