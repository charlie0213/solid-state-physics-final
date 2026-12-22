// Auto-discovers all lecture data files placed in this folder via Vite glob import.
const modules = import.meta.glob('./ch*.js', { eager: true });

const ORDER = [
  'ch6-1',
  'ch6-2',
  'ch6-3',
  'ch6-4',
  'ch6-5',
  'ch6-6',
  'ch6-7',
  'ch6-8',
  'ch6-9_ch7-1',
  'ch7-2',
  'ch7-3',
  'ch7-4',
  'ch7-5',
  'ch8-1',
  'ch8-2',
  'ch8-3',
  'ch8-4',
  'ch8-5',
];

export const lectures = ORDER.map((id) => {
  const key = `./${id}.js`;
  return modules[key]?.default || null;
}).filter(Boolean);

export const LECTURE_ORDER = ORDER;
