import { useEffect } from 'react';

// Дизайн выбирается параметром ?design=journal|gallery; без параметра — исходный макет.
// Переключатель виден при локальном запуске и на опубликованном сайте, если в адресе есть ?design=.

export const DESIGNS = {
  original: 'Макет',
  journal: 'Журнал',
  gallery: 'Галерея',
};

const params = new URLSearchParams(window.location.search);

export const initialDesign = params.get('design') in DESIGNS ? params.get('design') : 'original';

export const showDesignSwitch = import.meta.env.DEV || params.has('design');

export function saveDesign(design) {
  const next = new URLSearchParams(window.location.search);
  if (design === 'original') next.delete('design');
  else next.set('design', design);
  const query = next.toString();
  window.history.replaceState(null, '', `${window.location.pathname}${query ? `?${query}` : ''}`);
}

// Шрифты дизайна подключаются, только когда он выбран: исходный макет их не загружает
export function useFonts(href) {
  useEffect(() => {
    if (document.querySelector(`link[href="${href}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    document.head.append(link);
  }, [href]);
}
