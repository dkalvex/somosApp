// API placeholders - replace with real keys when ready
export const API_KEYS = {
  YOUTUBE_API_KEY: 'YOUR_YOUTUBE_API_KEY',
  INSTAGRAM_ACCESS_TOKEN: 'YOUR_INSTAGRAM_ACCESS_TOKEN',
};

export const API_URLS = {
  YOUTUBE_BASE: 'https://www.googleapis.com/youtube/v3',
  INSTAGRAM_BASE: 'https://graph.instagram.com/v18.0',
};

export const YOUTUBE_CHANNEL_ID = 'UC_SOMOS_IGLESIA_CHANNEL_ID';
export const INSTAGRAM_USER_ID = 'SOMOS_IGLESIA_IG_USER_ID';

// Cache TTLs in milliseconds
export const CACHE_TTL = {
  INSTAGRAM: 15 * 60 * 1000,     // 15 minutes
  YOUTUBE: 15 * 60 * 1000,       // 15 minutes
  LIVE_STATUS: 2 * 60 * 1000,    // 2 minutes
  CHURCH_INFO: 24 * 60 * 60 * 1000, // 24 hours
};

// Polling intervals in milliseconds
export const POLL_INTERVAL = {
  FOREGROUND: 5 * 60 * 1000,     // 5 minutes
  BACKGROUND: 15 * 60 * 1000,    // 15 minutes (OS minimum)
};

// Feature flags
export const USE_MOCK_DATA = true;
