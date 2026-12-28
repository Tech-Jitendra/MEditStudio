export type MediaType = 'image' | 'video';

export interface MediaItem {
  id: string;
  uri: string;
  type: MediaType;
  fileName: string | null;
  mimeType: string | null;
  width: number;
  height: number;
  duration: number | null;
  fileSize: number | null;
}

export type MediaFilter = 'all' | 'images' | 'videos';

export const MAX_MEDIA_SELECTION = 20;
