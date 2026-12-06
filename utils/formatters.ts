import { TMDB_CONFIG } from '@/services/api';

export const getImageUrl = (path: string): string =>
  `${TMDB_CONFIG.IMAGE_BASE_URL}${path}`;

export const formatDate = (date?: string | null): string => {
  if (!date) return 'TBA';

  const parsed = new Date(`${date}T00:00:00`);

  if (Number.isNaN(parsed.getTime())) return 'TBA';

  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

export const formatYear = (date?: string | null): string =>
  date?.split('-')[0] || 'TBA';

export const formatRuntime = (runtime?: number | null): string => {
  if (!runtime || runtime <= 0) return 'N/A';

  const hours = Math.floor(runtime / 60);
  const minutes = runtime % 60;

  if (!hours) return `${minutes}m`;

  return minutes ? `${hours}h ${minutes}m` : `${hours}h`;
};

export const formatCurrency = (amount?: number): string => {
  if (!amount || amount <= 0) return 'N/A';

  const units = [
    { value: 1e12, symbol: 'T' },
    { value: 1e9, symbol: 'B' },
    { value: 1e6, symbol: 'M' },
    { value: 1e3, symbol: 'K' },
  ];

  const unit = units.find((u) => amount >= u.value);

  if (!unit) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(amount);
  }

  const scaled = amount / unit.value;
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 1,
  }).format(scaled);

  return `${formatted}${unit.symbol}`;
};

export const formatRating = (rating: number, voteCount: number): string =>
  voteCount > 0 ? rating.toFixed(1) : 'N/A';

export const formatLanguage = (code?: string): string => {
  if (!code) return 'N/A';

  try {
    return (
      new Intl.DisplayNames(['en'], {
        type: 'language',
      }).of(code) || code.toUpperCase()
    );
  } catch {
    return code.toUpperCase();
  }
};

export const formatCountry = (code: string): string => {
  try {
    return (
      new Intl.DisplayNames(['en'], {
        type: 'region',
      }).of(code) || code
    );
  } catch {
    return code;
  }
};

export const getDaysUntil = (date?: string | null): number | null => {
  if (!date) return null;

  const target = new Date(`${date}T00:00:00`);
  const today = new Date();

  if (Number.isNaN(target.getTime())) return null;

  const targetDay = Date.UTC(
    target.getFullYear(),
    target.getMonth(),
    target.getDate(),
  );

  const currentDay = Date.UTC(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );

  return Math.round((targetDay - currentDay) / 86_400_000);
};
