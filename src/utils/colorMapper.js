export const COLOR_OPTIONS = [
  { name: 'İndigo', value: 'indigo', hex: '#4f46e5' },
  { name: 'Zümrüt', value: 'emerald', hex: '#059669' },
  { name: 'Gül', value: 'rose', hex: '#e11d48' },
  { name: 'Kehribar', value: 'amber', hex: '#d97706' },
  { name: 'Mor', value: 'purple', hex: '#9333ea' },
  { name: 'Turkuaz', value: 'cyan', hex: '#0891b2' },
  { name: 'Turuncu', value: 'orange', hex: '#ea580c' },
  { name: 'Pembe', value: 'pink', hex: '#db2777' }
];

export function getColorClasses(color) {
  const mapping = {
    indigo: {
      bg: 'bg-indigo-500',
      lightBg: 'bg-indigo-50 dark:bg-indigo-950/30',
      text: 'text-indigo-700 dark:text-indigo-300',
      border: 'border-indigo-200 dark:border-indigo-900/50',
      ring: 'ring-indigo-500',
      bullet: 'bg-indigo-600',
      hover: 'hover:bg-indigo-600',
      badge: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400'
    },
    emerald: {
      bg: 'bg-emerald-500',
      lightBg: 'bg-emerald-50 dark:bg-emerald-950/30',
      text: 'text-emerald-700 dark:text-emerald-300',
      border: 'border-emerald-200 dark:border-emerald-900/50',
      ring: 'ring-emerald-500',
      bullet: 'bg-emerald-600',
      hover: 'hover:bg-emerald-600',
      badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400'
    },
    rose: {
      bg: 'bg-rose-500',
      lightBg: 'bg-rose-50 dark:bg-rose-950/30',
      text: 'text-rose-700 dark:text-rose-300',
      border: 'border-rose-200 dark:border-rose-900/50',
      ring: 'ring-rose-500',
      bullet: 'bg-rose-600',
      hover: 'hover:bg-rose-600',
      badge: 'bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-400'
    },
    amber: {
      bg: 'bg-amber-500',
      lightBg: 'bg-amber-50 dark:bg-amber-950/30',
      text: 'text-amber-700 dark:text-amber-300',
      border: 'border-amber-200 dark:border-amber-900/50',
      ring: 'ring-amber-500',
      bullet: 'bg-amber-600',
      hover: 'hover:bg-amber-600',
      badge: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400'
    },
    purple: {
      bg: 'bg-purple-500',
      lightBg: 'bg-purple-50 dark:bg-purple-950/30',
      text: 'text-purple-700 dark:text-purple-300',
      border: 'border-purple-200 dark:border-purple-900/50',
      ring: 'ring-purple-500',
      bullet: 'bg-purple-600',
      hover: 'hover:bg-purple-600',
      badge: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400'
    },
    cyan: {
      bg: 'bg-cyan-500',
      lightBg: 'bg-cyan-50 dark:bg-cyan-950/30',
      text: 'text-cyan-700 dark:text-cyan-300',
      border: 'border-cyan-200 dark:border-cyan-900/50',
      ring: 'ring-cyan-500',
      bullet: 'bg-cyan-600',
      hover: 'hover:bg-cyan-600',
      badge: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-400'
    },
    orange: {
      bg: 'bg-orange-500',
      lightBg: 'bg-orange-50 dark:bg-orange-950/30',
      text: 'text-orange-700 dark:text-orange-300',
      border: 'border-orange-200 dark:border-orange-900/50',
      ring: 'ring-orange-500',
      bullet: 'bg-orange-600',
      hover: 'hover:bg-orange-600',
      badge: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400'
    },
    pink: {
      bg: 'bg-pink-500',
      lightBg: 'bg-pink-50 dark:bg-pink-950/30',
      text: 'text-pink-700 dark:text-pink-300',
      border: 'border-pink-200 dark:border-pink-900/50',
      ring: 'ring-pink-500',
      bullet: 'bg-pink-600',
      hover: 'hover:bg-pink-600',
      badge: 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-400'
    }
  };
  return mapping[color] || mapping.indigo;
}
