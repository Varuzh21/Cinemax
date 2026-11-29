import { isAxiosError } from 'axios';

const NETWORK_ERROR_MESSAGE =
	'No connection. Check your internet and try again.';

export function getErrorMessage(error: Error | null) {
	if (!error) return null;
	if (!isAxiosError(error)) return null;
	if (!error.response) return NETWORK_ERROR_MESSAGE;

	const responseData: unknown = error.response.data;

	if (
		typeof responseData === 'object' &&
		responseData !== null &&
		'message' in responseData &&
		typeof responseData.message === 'string'
	) {
		return responseData.message;
	}

	return null;
}
