import { Story, UserStories } from "@/types/story";

/**
 * Check if a story has expired based on current time
 */
export const isStoryExpired = (story: Story): boolean => {
	const now = Date.now();
	return now > story.expiresAt;
};

/**
 * Filter out expired stories from a list
 */
export const filterActiveStories = (stories: Story[]): Story[] => {
	return stories.filter((story) => !isStoryExpired(story));
};

/**
 * Calculate time remaining until story expires
 */
export const getTimeUntilExpiration = (story: Story): number => {
	const now = Date.now();
	return Math.max(0, story.expiresAt - now);
};

/**
 * Format time remaining in a human-readable format
 */
export const formatTimeRemaining = (milliseconds: number): string => {
	const hours = Math.floor(milliseconds / (1000 * 60 * 60));
	const minutes = Math.floor((milliseconds % (1000 * 60 * 60)) / (1000 * 60));

	if (hours > 0) {
		return `${hours}h ${minutes}m left`;
	} else if (minutes > 0) {
		return `${minutes}m left`;
	} else {
		return "Expires soon";
	}
};

/**
 * Generate random createdAt and expiresAt timestamps for a story
 */
export const generateRandomTimestamps = (): {
	createdAt: number;
	expiresAt: number;
} => {
	const now = Date.now();
	// Random time between 1 minute and 23 hours ago
	const minAgo = 1 * 60 * 1000; // 1 minute
	const maxAgo = 23 * 60 * 60 * 1000; // 23 hours
	const randomAgo = Math.floor(Math.random() * (maxAgo - minAgo)) + minAgo;

	const createdAt = now - randomAgo;
	const expiresAt = createdAt + 24 * 60 * 60 * 1000; // 24 hours from creation

	return { createdAt, expiresAt };
};

/**
 * Generate random timestamps for multiple stories ensuring they're in chronological order
 */
export const generateRandomTimestampsForStories = (
	count: number
): Array<{ createdAt: number; expiresAt: number }> => {
	const timestamps = [];
	for (let i = 0; i < count; i++) {
		timestamps.push(generateRandomTimestamps());
	}
	// Sort by createdAt (newest first)
	return timestamps.sort((a, b) => b.createdAt - a.createdAt);
};

/**
 * Get relative time string (e.g., "2h ago", "1d ago")
 */
export const getRelativeTime = (createdAt: number): string => {
	const now = Date.now();
	const diff = now - createdAt;

	const minutes = Math.floor(diff / (1000 * 60));
	const hours = Math.floor(diff / (1000 * 60 * 60));
	const days = Math.floor(diff / (1000 * 60 * 60 * 24));

	if (days > 0) {
		return `${days}d`;
	} else if (hours > 0) {
		return `${hours}h`;
	} else if (minutes > 0) {
		return `${minutes}m`;
	} else {
		return "now";
	}
};

/**
 * Group stories by username and create UserStories objects
 */
export const groupStoriesByUser = (stories: Story[]): UserStories[] => {
	const grouped = stories.reduce((acc, story) => {
		if (!acc[story.username]) {
			acc[story.username] = {
				username: story.username,
				profileImage: story.profileImage,
				stories: [],
				lastUpdated: 0,
			};
		}
		acc[story.username].stories.push(story);
		acc[story.username].lastUpdated = Math.max(
			acc[story.username].lastUpdated,
			story.createdAt
		);
		return acc;
	}, {} as Record<string, UserStories>);

	// Sort stories within each user by creation time (newest first)
	Object.values(grouped).forEach((userStories) => {
		userStories.stories.sort((a, b) => b.createdAt - a.createdAt);
	});

	// Return array sorted by most recent story
	return Object.values(grouped).sort((a, b) => b.lastUpdated - a.lastUpdated);
};

/**
 * Get all active user stories (filtering out expired stories)
 */
export const getActiveUserStories = (stories: Story[]): UserStories[] => {
	const activeStories = filterActiveStories(stories);
	return groupStoriesByUser(activeStories);
};

/**
 * Create a new story with automatic expiration (24 hours from now)
 */
export const createStoryWithExpiration = (
	storyData: Omit<Story, "createdAt" | "expiresAt" | "timestamp">
): Story => {
	const now = Date.now();
	const expiresAt = now + 24 * 60 * 60 * 1000; // 24 hours from now

	return {
		...storyData,
		createdAt: now,
		expiresAt,
		timestamp: getRelativeTime(now),
	};
};
