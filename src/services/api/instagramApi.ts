import axiosClient from './axiosClient';
import {
  USE_MOCK_DATA,
  API_URLS,
  API_KEYS,
  INSTAGRAM_USER_ID,
} from '../../utils/constants';
import { mockInstagramPosts } from '../../mocks/instagramPosts';
import type { InstagramPost, InstagramFeedResponse } from '../../types/instagram';

const FIELDS =
  'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,like_count,comments_count,children{id,media_type,media_url,thumbnail_url}';

/**
 * Fetch all Instagram posts for the configured account.
 * Returns mock data when USE_MOCK_DATA is enabled.
 */
export async function fetchInstagramPosts(): Promise<InstagramPost[]> {
  try {
    if (USE_MOCK_DATA) {
      await new Promise<void>((resolve) => setTimeout(() => resolve(), 500));
      return mockInstagramPosts;
    }

    const response = await axiosClient.get<InstagramFeedResponse>(
      `${API_URLS.INSTAGRAM_BASE}/${INSTAGRAM_USER_ID}/media`,
      {
        params: {
          fields: FIELDS,
          access_token: API_KEYS.INSTAGRAM_ACCESS_TOKEN,
        },
      },
    );

    return response.data.data;
  } catch (error) {
    console.error('[instagramApi] fetchInstagramPosts failed:', error);
    return [];
  }
}

/**
 * Fetch a single Instagram post by its id.
 * Returns null if the post is not found.
 */
export async function fetchInstagramPost(
  id: string,
): Promise<InstagramPost | null> {
  try {
    if (USE_MOCK_DATA) {
      await new Promise<void>((resolve) => setTimeout(() => resolve(), 500));
      const post = mockInstagramPosts.find((p) => p.id === id) ?? null;
      return post;
    }

    const response = await axiosClient.get<InstagramPost>(
      `${API_URLS.INSTAGRAM_BASE}/${id}`,
      {
        params: {
          fields: FIELDS,
          access_token: API_KEYS.INSTAGRAM_ACCESS_TOKEN,
        },
      },
    );

    return response.data;
  } catch (error) {
    console.error(`[instagramApi] fetchInstagramPost(${id}) failed:`, error);
    return null;
  }
}
