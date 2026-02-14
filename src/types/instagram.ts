export type InstagramMediaType = 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';

export interface InstagramPost {
  id: string;
  caption: string;
  media_type: InstagramMediaType;
  media_url: string;
  thumbnail_url?: string; // For VIDEO type
  permalink: string;
  timestamp: string;
  like_count: number;
  comments_count: number;
  children?: InstagramCarouselItem[];
}

export interface InstagramCarouselItem {
  id: string;
  media_type: 'IMAGE' | 'VIDEO';
  media_url: string;
  thumbnail_url?: string;
}

export interface InstagramFeedResponse {
  data: InstagramPost[];
  paging?: {
    cursors: {
      before: string;
      after: string;
    };
    next?: string;
  };
}
