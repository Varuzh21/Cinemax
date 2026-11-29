const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/';

type ImageSize = 'w342' | 'w500' | 'w780' | 'original';

export function getImageUrl(path: string | null, size: ImageSize) {
	if (!path) return null;

	return `${TMDB_IMAGE_BASE_URL}${size}${path}`;
}
