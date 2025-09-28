export interface Story {
	id: number;
	username: string;
	profileImage: string;
	image: string;
	timestamp: string;
	createdAt: number; // Unix timestamp when story was created
	expiresAt: number; // Unix timestamp when story expires (24 hours later)
}

export interface UserStories {
	username: string;
	profileImage: string;
	stories: Story[];
	lastUpdated: number; // Timestamp of the most recent story
}
