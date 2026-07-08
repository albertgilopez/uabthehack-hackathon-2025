// Flickr API Configuration
export const FLICKR_CONFIG = {
  apiKey: '176d97fe19eb653d0db44836aad310d2',
  apiSecret: '7f278d41dffb0825',
  userId: '199676282@N08',
  username: 'enginyeriauab',
  albumId: '72177720330234915',
  albumUrl: 'https://www.flickr.com/photos/enginyeriauab/albums/72177720330234915/'
}

export interface FlickrPhoto {
  id: string
  secret: string
  server: string
  farm: number
  title: string
  url_m?: string
  url_l?: string
  url_o?: string
}

/**
 * Build photo URL from Flickr photo data
 * Sizes: s (75x75), q (150x150), t (100px), m (240px), n (320px),
 *        w (400px), z (640px), c (800px), b (1024px), h (1600px), o (original)
 */
export function getPhotoUrl(photo: FlickrPhoto, size: string = 'b'): string {
  if (size === 'm' && photo.url_m) return photo.url_m
  if (size === 'b' && photo.url_l) return photo.url_l
  if (size === 'o' && photo.url_o) return photo.url_o
  return `https://live.staticflickr.com/${photo.server}/${photo.id}_${photo.secret}_${size}.jpg`
}
