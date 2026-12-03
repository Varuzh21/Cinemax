const releaseDateFormat = new Intl.DateTimeFormat('en-US', {
	month: 'long',
	day: 'numeric',
	year: 'numeric',
	timeZone: 'UTC',
});

export function formatReleaseDate(releaseDate: string | null) {
	if (!releaseDate) return null;

	return `On ${releaseDateFormat.format(new Date(releaseDate))}`;
}
