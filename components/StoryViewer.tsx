"use client";

import { UserStories } from "@/types/story";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

interface StoryViewerProps {
	userStories: UserStories[];
	initialUserIndex: number;
	initialStoryIndex: number;
	onClose: () => void;
}

export default function StoryViewer({
	userStories,
	initialUserIndex,
	initialStoryIndex,
	onClose,
}: StoryViewerProps) {
	const [currentUserIndex, setCurrentUserIndex] = useState(initialUserIndex);
	const [currentStoryIndex, setCurrentStoryIndex] = useState(initialStoryIndex);
	const [progress, setProgress] = useState(0);
	const [isLoading, setIsLoading] = useState(true);
	const [touchStart, setTouchStart] = useState<number | null>(null);
	const [touchEnd, setTouchEnd] = useState<number | null>(null);

	const currentUser = userStories[currentUserIndex];
	const currentStory = currentUser?.stories[currentStoryIndex];
	const STORY_DURATION = 5000; // 5 seconds

	const goToNext = useCallback(() => {
		// First try to go to next story in current user
		if (currentStoryIndex < currentUser.stories.length - 1) {
			setCurrentStoryIndex(currentStoryIndex + 1);
			setProgress(0);
			setIsLoading(true);
		}
		// Then try to go to next user's first story
		else if (currentUserIndex < userStories.length - 1) {
			setCurrentUserIndex(currentUserIndex + 1);
			setCurrentStoryIndex(0);
			setProgress(0);
			setIsLoading(true);
		}
		// No more stories, close viewer
		else {
			onClose();
		}
	}, [
		currentUserIndex,
		currentStoryIndex,
		currentUser,
		userStories.length,
		onClose,
	]);

	const goToPrevious = useCallback(() => {
		// First try to go to previous story in current user
		if (currentStoryIndex > 0) {
			setCurrentStoryIndex(currentStoryIndex - 1);
			setProgress(0);
			setIsLoading(true);
		}
		// Then try to go to previous user's last story
		else if (currentUserIndex > 0) {
			const previousUser = userStories[currentUserIndex - 1];
			setCurrentUserIndex(currentUserIndex - 1);
			setCurrentStoryIndex(previousUser.stories.length - 1);
			setProgress(0);
			setIsLoading(true);
		}
	}, [currentUserIndex, currentStoryIndex, userStories]);

	const handleLeftTap = useCallback(() => {
		goToPrevious();
	}, [goToPrevious]);

	const handleRightTap = useCallback(() => {
		goToNext();
	}, [goToNext]);

	// Auto-advance timer
	useEffect(() => {
		if (isLoading) return;

		const interval = setInterval(() => {
			setProgress((prev) => {
				const newProgress = prev + 100 / (STORY_DURATION / 100);
				if (newProgress >= 100) {
					goToNext();
					return 0;
				}
				return newProgress;
			});
		}, 100);

		return () => clearInterval(interval);
	}, [goToNext, isLoading]);

	// Keyboard navigation
	useEffect(() => {
		const handleKeyPress = (e: KeyboardEvent) => {
			if (e.key === "ArrowLeft") {
				goToPrevious();
			} else if (e.key === "ArrowRight" || e.key === " ") {
				e.preventDefault();
				goToNext();
			} else if (e.key === "Escape") {
				onClose();
			}
		};

		window.addEventListener("keydown", handleKeyPress);
		return () => window.removeEventListener("keydown", handleKeyPress);
	}, [goToPrevious, goToNext, onClose]);

	const handleImageLoad = () => {
		setIsLoading(false);
	};

	// Touch handlers for swipe gestures
	const handleTouchStart = (e: React.TouchEvent) => {
		setTouchEnd(null);
		setTouchStart(e.targetTouches[0].clientX);
	};

	const handleTouchMove = (e: React.TouchEvent) => {
		setTouchEnd(e.targetTouches[0].clientX);
	};

	const handleTouchEnd = () => {
		if (!touchStart || !touchEnd) return;

		const distance = touchStart - touchEnd;
		const isLeftSwipe = distance > 50;
		const isRightSwipe = distance < -50;

		if (isLeftSwipe) {
			goToNext();
		} else if (isRightSwipe) {
			goToPrevious();
		}
	};

	if (!currentStory) return null;

	return (
		<div className="fixed inset-0 bg-black z-50 flex flex-col max-w-lg mx-auto">
			<div className="flex gap-1 p-2 pt-safe">
				{currentUser.stories.map((_, storyIndex) => (
					<div
						key={storyIndex}
						className="flex-1 h-1 bg-gray-600 rounded overflow-hidden">
						<div
							className="h-full bg-white transition-all duration-100 ease-linear"
							style={{
								width:
									storyIndex < currentStoryIndex
										? "100%"
										: storyIndex === currentStoryIndex
										? `${progress}%`
										: "0%",
							}}
						/>
					</div>
				))}
			</div>

			<div className="flex items-center justify-between p-4 text-white">
				<div className="flex items-center gap-3">
					<div className="relative w-8 h-8">
						<Image
							src={currentStory.profileImage}
							alt={currentStory.username}
							fill
							className="rounded-full object-cover"
						/>
					</div>
					<div>
						<p className="font-semibold text-sm">{currentStory.username}</p>
						<p className="text-xs text-gray-300">{currentStory.timestamp}</p>
					</div>
				</div>
				<button
					onClick={onClose}
					className="w-8 h-8 flex items-center justify-center">
					<svg
						className="w-6 h-6"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24">
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M6 18L18 6M6 6l12 12"
						/>
					</svg>
				</button>
			</div>

			<div className="flex-1 relative">
				{isLoading && (
					<div className="absolute inset-0 flex items-center justify-center bg-black">
						<div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin" />
					</div>
				)}

				<div
					className="relative w-full h-full"
					onTouchStart={handleTouchStart}
					onTouchMove={handleTouchMove}
					onTouchEnd={handleTouchEnd}>
					<Image
						src={currentStory.image}
						alt={`Story by ${currentStory.username}`}
						fill
						className="object-cover"
						onLoad={handleImageLoad}
						priority
					/>

					{/* Tap areas for navigation */}
					<div className="absolute inset-0 flex">
						{/* Left tap area */}
						<div
							className="w-1/3 h-full cursor-pointer"
							onClick={handleLeftTap}
						/>
						{/* Right tap area */}
						<div
							className="w-2/3 h-full cursor-pointer"
							onClick={handleRightTap}
						/>
					</div>
				</div>
			</div>

			{/* Navigation indicators (optional visual feedback) */}
			<div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 pb-safe">
				{/* User navigation indicator */}
				<div className="flex gap-1">
					{userStories.map((user, userIndex) => (
						<div
							key={user.username}
							className={`w-2 h-2 rounded-full transition-all ${
								userIndex === currentUserIndex
									? "bg-white"
									: "bg-white bg-opacity-30"
							}`}
						/>
					))}
				</div>

				{/* Story navigation indicators */}
				<div className="flex gap-2">
					{(currentStoryIndex > 0 || currentUserIndex > 0) && (
						<div className="px-3 py-1 bg-black bg-opacity-50 rounded-full text-white text-xs backdrop-blur-sm">
							← Previous
						</div>
					)}
					{(currentStoryIndex < currentUser.stories.length - 1 ||
						currentUserIndex < userStories.length - 1) && (
						<div className="px-3 py-1 bg-black bg-opacity-50 rounded-full text-white text-xs backdrop-blur-sm">
							Next →
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
