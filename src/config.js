const env = import.meta.env;

export const contactInfo = {
  phone: env.VITE_PHONE?.trim() || '',
  whatsapp: env.VITE_WHATSAPP?.trim() || '',
  email: env.VITE_EMAIL?.trim() || '',
  city: env.VITE_CITY?.trim() || '',
  instagramUrl: env.VITE_INSTAGRAM_URL?.trim() || '',
  facebookUrl: env.VITE_FACEBOOK_URL?.trim() || '',
  twitterUrl: env.VITE_TWITTER_URL?.trim() || '',
  telegramUrl: env.VITE_TELEGRAM_URL?.trim() || '',
  youtubeUrl: env.VITE_YOUTUBE_URL?.trim() || '',
};
