"use client";

import { UserStories } from "@/types/story";
import Image from "next/image";

interface StoryListProps {
	userStories: UserStories[];
	onStoryClick: (userIndex: number, storyIndex: number) => void;
}

export default function StoryList({
	userStories,
	onStoryClick,
}: StoryListProps) {
	return (
		<div className="w-full">
			<div className="px-4 py-2 flex justify-between items-center">
				<h2 className="text-lg font-semibold text-gray-800">Stories</h2>
				{userStories.length === 0 && (
					<p className="text-sm text-gray-500">All stories expired</p>
				)}
			</div>

			{userStories.length === 0 ? (
				<div className="px-4 py-8 text-center">
					<div className="w-16 h-16 mx-auto rounded-full bg-gray-200 flex items-center justify-center mb-3">
						<svg
							className="w-8 h-8 text-gray-400"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24">
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
								d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
							/>
						</svg>
					</div>
					<p className="text-gray-500 text-sm">All stories have expired</p>
					<p className="text-gray-400 text-xs mt-1">
						Stories disappear after 24 hours
					</p>
				</div>
			) : (
				<div className="overflow-x-auto scrollbar-hide">
					<div className="flex gap-4 px-4 pb-4">
						{userStories.map((userStory, userIndex) => (
							<div
								key={`${userStory.username}-${userIndex}`}
								onClick={() => onStoryClick(userIndex, 0)}
								className="flex-shrink-0 cursor-pointer group">
								<div className="relative">
									{/* Story ring with multiple progress bars */}
									<div className="w-16 h-16 rounded-full relative">
										{/* Individual progress bars for each story */}
										<svg
											className="w-full h-full -rotate-90 absolute inset-0"
											viewBox="0 0 36 36">
											{userStory.stories.map((story, storyIndex) => {
												const totalStories = userStory.stories.length;
												const segmentAngle = 360 / totalStories;
												const startAngle = storyIndex * segmentAngle;
												const strokeDasharray = `${segmentAngle * 0.85} ${
													360 - segmentAngle * 0.85
												}`;
												const strokeDashoffset = -startAngle;

												return (
													<circle
														key={story.id}
														cx="18"
														cy="18"
														r="16"
														fill="transparent"
														stroke={`url(#gradient-${userIndex}-${storyIndex})`}
														strokeWidth="2"
														strokeDasharray={strokeDasharray}
														strokeDashoffset={strokeDashoffset}
														className="drop-shadow-sm"
													/>
												);
											})}

											{/* Define gradients for each story segment */}
											<defs>
												{userStory.stories.map((story, storyIndex) => (
													<linearGradient
														key={`gradient-${userIndex}-${storyIndex}`}
														id={`gradient-${userIndex}-${storyIndex}`}
														x1="0%"
														y1="0%"
														x2="100%"
														y2="100%">
														<stop offset="0%" stopColor="#fbbf24" />
														<stop offset="50%" stopColor="#ef4444" />
														<stop offset="100%" stopColor="#a855f7" />
													</linearGradient>
												))}
											</defs>
										</svg>

										{/* Profile image */}
										<div className="absolute inset-1 rounded-full bg-white p-0.5">
											<div className="relative w-full h-full">
												<Image
													src={userStory.profileImage}
													alt={userStory.username}
													fill
													className="rounded-full object-cover"
												/>
											</div>
										</div>

										{/* Story count indicator */}
										<div className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center border-2 border-white">
											<span className="text-white text-xs font-bold">
												{userStory.stories.length}
											</span>
										</div>
									</div>

									{/* Username and story info */}
									<div className="text-center mt-1">
										<p className="text-xs text-gray-700 truncate w-16 group-hover:text-gray-900">
											{userStory.username}
										</p>
										<p className="text-xs text-blue-500 truncate w-16">
											{userStory.stories.length} stories
										</p>
									</div>
								</div>
							</div>
						))}
					</div>
				</div>
			)}
		</div>
	);
}
