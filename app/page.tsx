"use client";

import CreateStoryForm from "@/components/CreateStoryForm";
import StoryList from "@/components/StoryList";
import StoryViewer from "@/components/StoryViewer";
import { Story, UserStories } from "@/types/story";
import {
	filterActiveStories,
	generateRandomTimestamps,
	getActiveUserStories,
	getRelativeTime,
} from "@/utils/storyHelpers";
import { useEffect, useState } from "react";

export default function Home() {
	const [allStories, setAllStories] = useState<Story[]>([]);
	const [activeStories, setActiveStories] = useState<Story[]>([]);
	const [userStories, setUserStories] = useState<UserStories[]>([]);
	const [selectedUserIndex, setSelectedUserIndex] = useState<number | null>(
		null
	);
	const [selectedStoryIndex, setSelectedStoryIndex] = useState<number>(0);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchStories = async () => {
			try {
				const response = await fetch("/stories.json");
				const data = await response.json();

				// Generate random timestamps for each story on every render
				const updatedStories = data.map((story: Story) => {
					const { createdAt, expiresAt } = generateRandomTimestamps();
					return {
						...story,
						createdAt,
						expiresAt,
						timestamp: getRelativeTime(createdAt),
					};
				});

				setAllStories(updatedStories);
				const activeStoriesFiltered = filterActiveStories(updatedStories);
				setActiveStories(activeStoriesFiltered);
				const userStoriesData = getActiveUserStories(updatedStories);
				setUserStories(userStoriesData);
			} catch (error) {
				console.error("Error fetching stories:", error);
			} finally {
				setLoading(false);
			}
		};

		fetchStories();
	}, []);

	// Check for expired stories every minute
	useEffect(() => {
		const interval = setInterval(() => {
			const filtered = filterActiveStories(allStories);
			const updatedStories = filtered.map((story) => ({
				...story,
				timestamp: getRelativeTime(story.createdAt),
			}));
			setActiveStories(updatedStories);
			setUserStories(getActiveUserStories(allStories));
		}, 60000); // Check every minute

		return () => clearInterval(interval);
	}, [allStories]);

	const handleStoryClick = (userIndex: number, storyIndex: number) => {
		setSelectedUserIndex(userIndex);
		setSelectedStoryIndex(storyIndex);
	};

	const handleCloseStory = () => {
		setSelectedUserIndex(null);
		setSelectedStoryIndex(0);
	};

	const handleAddStory = (newStory: Story) => {
		const updatedAllStories = [newStory, ...allStories];
		setAllStories(updatedAllStories);
		setActiveStories(filterActiveStories(updatedAllStories));
		setUserStories(getActiveUserStories(updatedAllStories));
	};

	const refreshStories = async () => {
		setLoading(true);
		try {
			const response = await fetch("/stories.json");
			const data = await response.json();

			// Generate fresh random timestamps for each story
			const updatedStories = data.map((story: Story) => {
				const { createdAt, expiresAt } = generateRandomTimestamps();
				return {
					...story,
					createdAt,
					expiresAt,
					timestamp: getRelativeTime(createdAt),
				};
			});

			setAllStories(updatedStories);
			const activeStoriesFiltered = filterActiveStories(updatedStories);
			setActiveStories(activeStoriesFiltered);
			setUserStories(getActiveUserStories(updatedStories));
		} catch (error) {
			console.error("Error refreshing stories:", error);
		} finally {
			setLoading(false);
		}
	};

	if (loading) {
		return (
			<div className="min-h-screen flex items-center justify-center bg-gray-50">
				<div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-gray-50">
			{/* Header */}
			<div className="bg-white border-b border-gray-200 sticky top-0 z-10">
				<div className="max-w-md mx-auto">
					<div className="flex items-center justify-between px-4 py-3">
						<h1 className="text-xl font-bold text-gray-800">Stories</h1>
						<button
							onClick={refreshStories}
							disabled={loading}
							className="p-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-full transition-colors disabled:opacity-50"
							title="Refresh Stories with Random Times">
							<svg
								className={`w-5 h-5 ${loading ? "animate-spin" : ""}`}
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24">
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
								/>
							</svg>
						</button>
					</div>
				</div>
			</div>

			{/* Main content */}
			<div className="max-w-md mx-auto">
				<div className="py-4">
					{loading ? (
						<div className="flex justify-center items-center py-8">
							<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
						</div>
					) : userStories.length > 0 ? (
						<StoryList
							userStories={userStories}
							onStoryClick={handleStoryClick}
						/>
					) : (
						<div className="px-4 py-8 text-center">
							<p className="text-gray-500 text-sm mb-4">
								No active stories available
							</p>
							<p className="text-xs text-gray-400">
								Stories automatically expire after 24 hours
							</p>
						</div>
					)}
				</div>

				<CreateStoryForm onAddStory={handleAddStory} />

				{/* Placeholder content to show this is mobile-first */}
				<div className="px-4 py-8">
					<div className="bg-white rounded-lg p-6 shadow-sm">
						<h3 className="text-lg font-semibold text-gray-800 mb-2">
							Instagram Stories Demo
						</h3>
						<p className="text-gray-600 text-sm leading-relaxed">
							Create your own story or view existing ones. All stories
							automatically disappear after 24 hours!
						</p>

						<div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
							<div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
								<h4 className="text-sm font-semibold text-purple-800 mb-1">
									📸 Create Stories
								</h4>
								<p className="text-xs text-purple-600">
									Add your own custom story with username, profile pic, and
									story image
								</p>
							</div>

							<div className="p-3 bg-green-50 rounded-lg border border-green-200">
								<h4 className="text-sm font-semibold text-green-800 mb-1">
									🎲 Random Times
								</h4>
								<p className="text-xs text-green-600">
									Story timestamps are randomly generated on each page load
								</p>
							</div>

							<div className="p-3 bg-red-50 rounded-lg border border-red-200 sm:col-span-2">
								<h4 className="text-sm font-semibold text-red-800 mb-1">
									⏰ Live Stories
								</h4>
								<p className="text-xs text-red-600">
									{loading
										? "Loading..."
										: `${userStories.length} users • ${activeStories.length} stories`}
								</p>
							</div>
						</div>

						<div className="mt-4">
							<h4 className="text-sm font-semibold text-gray-700 mb-2">
								Navigation:
							</h4>
							<ul className="space-y-2 text-sm text-gray-600">
								<li className="flex items-center gap-2">
									<span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
									Tap left side to go to previous story
								</li>
								<li className="flex items-center gap-2">
									<span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
									Tap right side to go to next story
								</li>
								<li className="flex items-center gap-2">
									<span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
									Stories auto-advance after 5 seconds
								</li>
								<li className="flex items-center gap-2">
									<span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
									Tap × to close story viewer
								</li>
							</ul>
						</div>
					</div>
				</div>
			</div>

			{/* Story Viewer */}
			{selectedUserIndex !== null && (
				<StoryViewer
					userStories={userStories}
					initialUserIndex={selectedUserIndex}
					initialStoryIndex={selectedStoryIndex}
					onClose={handleCloseStory}
				/>
			)}
		</div>
	);
}
