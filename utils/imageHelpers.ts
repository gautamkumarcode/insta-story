/**
 * Validate if a URL points to a valid image
 */
export const validateImageUrl = (url: string): Promise<boolean> => {
	return new Promise((resolve) => {
		const img = new Image();
		img.onload = () => resolve(true);
		img.onerror = () => resolve(false);
		img.src = url;
	});
};

/**
 * Check if URL is a valid format
 */
export const isValidUrlFormat = (url: string): boolean => {
	try {
		new URL(url);
		return true;
	} catch {
		return false;
	}
};

/**
 * Get image dimensions
 */
export const getImageDimensions = (
	url: string
): Promise<{ width: number; height: number } | null> => {
	return new Promise((resolve) => {
		const img = new Image();
		img.onload = () => resolve({ width: img.width, height: img.height });
		img.onerror = () => resolve(null);
		img.src = url;
	});
};
