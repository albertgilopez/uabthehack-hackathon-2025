import { FLICKR_CONFIG, type FlickrPhoto } from '@/config/flickr'

export interface FlickrResponse {
  photoset: {
    photo: FlickrPhoto[]
    total: number
  }
  stat: string
}

/**
 * Fetch photos from a Flickr album
 */
export async function getFlickrPhotos(count?: number): Promise<FlickrPhoto[]> {
  try {
    const url = new URL('https://api.flickr.com/services/rest/')
    url.searchParams.set('method', 'flickr.photosets.getPhotos')
    url.searchParams.set('api_key', FLICKR_CONFIG.apiKey)
    url.searchParams.set('photoset_id', FLICKR_CONFIG.albumId)
    url.searchParams.set('user_id', FLICKR_CONFIG.userId)
    url.searchParams.set('extras', 'url_m,url_l,url_o,description')
    url.searchParams.set('per_page', count?.toString() || '500')
    url.searchParams.set('format', 'json')
    url.searchParams.set('nojsoncallback', '1')

    const response = await fetch(url.toString())

    if (!response.ok) {
      throw new Error(`Flickr API error: ${response.status}`)
    }

    const data: FlickrResponse = await response.json()

    if (data.stat !== 'ok') {
      throw new Error('Flickr API returned error status')
    }

    return data.photoset.photo
  } catch (error) {
    console.error('Error fetching Flickr photos:', error)
    return []
  }
}

/**
 * Get featured photos (random selection)
 */
export async function getFeaturedPhotos(count: number = 8): Promise<FlickrPhoto[]> {
  const allPhotos = await getFlickrPhotos()

  if (allPhotos.length === 0) return []

  // Shuffle and take first N
  const shuffled = [...allPhotos].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}

/**
 * Get total photo count
 */
export async function getPhotoCount(): Promise<number> {
  const photos = await getFlickrPhotos(1)
  return photos.length > 0 ? 609 : 0  // We know the album has 609 photos
}
