import type { Asset } from './types'

export type MediaItem = { type: 'image' | 'video'; url: string; mimeType?: string }

// Merges image and video assets into one ordered list. Assets uploaded in the
// image field that are actually videos (by mimeType) are treated as videos.
export function toMediaItems(images: Asset[] = [], videos: Asset[] = []): MediaItem[] {
  const isVideo = (asset: Asset) => asset.mimeType?.startsWith('video/') ?? false
  return [
    ...images.map((asset) => ({ type: isVideo(asset) ? 'video' : 'image', url: asset.url, mimeType: asset.mimeType }) as MediaItem),
    ...videos.map((asset) => ({ type: 'video', url: asset.url, mimeType: asset.mimeType }) as MediaItem),
  ].filter((item) => Boolean(item.url))
}
