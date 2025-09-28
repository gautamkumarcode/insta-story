"use client";

import { Story } from "@/types/story";
import { createStoryWithExpiration } from "@/utils/storyHelpers";
import { useState } from "react";

interface CreateStoryFormProps {
	onAddStory: (story: Story) => void;
}

// Sample image URLs for demo purposes
const SAMPLE_PROFILE_IMAGES = [
	"https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop",
	"https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&h=150&fit=crop",
	"https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop",
	"https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop",
	"https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
];

const SAMPLE_STORY_IMAGES = [
	"https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=600&fit=crop",
	"https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=600&fit=crop",
	"https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400&h=600&fit=crop",
	"https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=600&fit=crop",
	"https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=600&fit=crop",
	"https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=600&fit=crop",
];

export default function CreateStoryForm({ onAddStory }: CreateStoryFormProps) {
	const [isOpen, setIsOpen] = useState(false);
	const [formData, setFormData] = useState({
		username: "",
		profileImage: SAMPLE_PROFILE_IMAGES[0],
		image: SAMPLE_STORY_IMAGES[0],
	});
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [showPreview, setShowPreview] = useState(false);

	const handlePreview = (e: React.FormEvent) => {
		e.preventDefault();

		if (!formData.username.trim()) {
			alert("Please enter a username");
			return;
		}

		setShowPreview(true);
	};

	const handleConfirmCreate = async () => {
		setIsSubmitting(true);

		try {
			const newStory = createStoryWithExpiration({
				id: Date.now(),
				username: formData.username.trim(),
				profileImage: formData.profileImage,
				image: formData.image,
			});

			onAddStory(newStory);

			// Reset form
			setFormData({
				username: "",
				profileImage: SAMPLE_PROFILE_IMAGES[0],
				image: SAMPLE_STORY_IMAGES[0],
			});

			setIsOpen(false);
			setShowPreview(false);
		} catch (error) {
			console.error("Error creating story:", error);
			alert("Failed to create story. Please try again.");
		} finally {
			setIsSubmitting(false);
		}
	};

	const handleQuickAdd = () => {
		const randomProfile =
			SAMPLE_PROFILE_IMAGES[
				Math.floor(Math.random() * SAMPLE_PROFILE_IMAGES.length)
			];
		const randomImage =
			SAMPLE_STORY_IMAGES[
				Math.floor(Math.random() * SAMPLE_STORY_IMAGES.length)
			];

		const quickStory = createStoryWithExpiration({
			id: Date.now(),
			username: `user_${Date.now().toString().slice(-4)}`,
			profileImage: randomProfile,
			image: randomImage,
		});

		onAddStory(quickStory);
	};

	if (!isOpen) {
		return (
			<div className="px-4 py-4">
				<div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
					<h4 className="text-sm font-semibold text-purple-800 mb-2">
						📸 Create Your Story
					</h4>
					<p className="text-xs text-purple-600 mb-3">
						Add your own story that will disappear after 24 hours!
					</p>
					<div className="flex gap-2 flex-wrap">
						<button
							onClick={() => setIsOpen(true)}
							className="bg-purple-500 hover:bg-purple-600 text-white text-sm px-4 py-2 rounded-full transition-colors flex items-center gap-2">
							<svg
								className="w-4 h-4"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24">
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M12 4v16m8-8H4"
								/>
							</svg>
							Custom Story
						</button>
						<button
							onClick={handleQuickAdd}
							className="bg-pink-500 hover:bg-pink-600 text-white text-sm px-4 py-2 rounded-full transition-colors flex items-center gap-2">
							<svg
								className="w-4 h-4"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24">
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M13 10V3L4 14h7v7l9-11h-7z"
								/>
							</svg>
							Quick Add
						</button>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="px-4 py-4">
			<div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
				<div className="flex items-center justify-between mb-4">
					<h4 className="text-lg font-semibold text-gray-800">
						Create New Story
					</h4>
					<button
						onClick={() => setIsOpen(false)}
						className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600">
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

				<form onSubmit={handlePreview} className="space-y-4">
					{/* Username Input */}
					<div>
						<label
							htmlFor="username"
							className="block text-sm font-medium text-gray-700 mb-1">
							Username *
						</label>
						<input
							type="text"
							id="username"
							value={formData.username}
							onChange={(e) =>
								setFormData((prev) => ({ ...prev, username: e.target.value }))
							}
							placeholder="Enter your username (e.g., john_doe)"
							className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
							maxLength={20}
							required
						/>
						<div className="flex justify-between mt-1">
							<span className="text-xs text-gray-500">
								{formData.username.length}/20 characters
							</span>
							{formData.username.length > 0 && (
								<span className="text-xs text-green-600">✓ Valid</span>
							)}
						</div>
					</div>

					{/* Profile Image Selection */}
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">
							Profile Picture
						</label>
						<div className="grid grid-cols-5 gap-2">
							{SAMPLE_PROFILE_IMAGES.map((imageUrl, index) => (
								<button
									key={index}
									type="button"
									onClick={() =>
										setFormData((prev) => ({ ...prev, profileImage: imageUrl }))
									}
									className={`relative w-12 h-12 rounded-full overflow-hidden border-2 transition-all ${
										formData.profileImage === imageUrl
											? "border-purple-500 ring-2 ring-purple-200"
											: "border-gray-300 hover:border-purple-300"
									}`}>
									<img
										src={imageUrl}
										alt={`Profile option ${index + 1}`}
										className="w-full h-full object-cover"
									/>
								</button>
							))}
						</div>
					</div>

					{/* Story Image Selection */}
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">
							Story Image
						</label>
						<div className="grid grid-cols-3 gap-2">
							{SAMPLE_STORY_IMAGES.map((imageUrl, index) => (
								<button
									key={index}
									type="button"
									onClick={() =>
										setFormData((prev) => ({ ...prev, image: imageUrl }))
									}
									className={`relative aspect-[3/4] rounded-lg overflow-hidden border-2 transition-all ${
										formData.image === imageUrl
											? "border-purple-500 ring-2 ring-purple-200"
											: "border-gray-300 hover:border-purple-300"
									}`}>
									<img
										src={imageUrl}
										alt={`Story option ${index + 1}`}
										className="w-full h-full object-cover"
									/>
								</button>
							))}
						</div>
					</div>

					{/* Custom URLs Section */}
					<div className="border-t pt-4">
						<button
							type="button"
							onClick={() => {
								const customProfileUrl = prompt(
									"Enter custom profile image URL (optional):"
								);
								if (customProfileUrl && customProfileUrl.trim()) {
									setFormData((prev) => ({
										...prev,
										profileImage: customProfileUrl.trim(),
									}));
								}
							}}
							className="text-sm text-purple-600 hover:text-purple-800 mb-2 block">
							+ Use custom profile image URL
						</button>
						<button
							type="button"
							onClick={() => {
								const customStoryUrl = prompt(
									"Enter custom story image URL (optional):"
								);
								if (customStoryUrl && customStoryUrl.trim()) {
									setFormData((prev) => ({
										...prev,
										image: customStoryUrl.trim(),
									}));
								}
							}}
							className="text-sm text-purple-600 hover:text-purple-800 block">
							+ Use custom story image URL
						</button>
					</div>

					{/* Submit Button */}
					<div className="flex gap-3 pt-4">
						<button
							type="submit"
							disabled={!formData.username.trim()}
							className="flex-1 bg-purple-500 hover:bg-purple-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2">
							<svg
								className="w-5 h-5"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24">
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
								/>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
								/>
							</svg>
							Preview Story
						</button>
						<button
							type="button"
							onClick={() => setIsOpen(false)}
							className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
							Cancel
						</button>
					</div>
				</form>

				<div className="mt-4 p-3 bg-amber-50 rounded-lg border border-amber-200">
					<p className="text-xs text-amber-600">
						💡 Your story will be visible for 24 hours and then automatically
						disappear!
					</p>
				</div>
			</div>

			{/* Preview Modal */}
			{showPreview && (
				<div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4">
					<div className="bg-black rounded-lg overflow-hidden max-w-sm w-full aspect-[9/16] relative">
						{/* Story Preview */}
						<div className="relative w-full h-full">
							<img
								src={formData.image}
								alt="Story preview"
								className="w-full h-full object-cover"
							/>

							{/* Header */}
							<div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/50 to-transparent">
								<div className="flex items-center gap-3">
									<img
										src={formData.profileImage}
										alt={formData.username}
										className="w-8 h-8 rounded-full object-cover border-2 border-white"
									/>
									<div>
										<p className="font-semibold text-white text-sm">
											{formData.username}
										</p>
										<p className="text-xs text-gray-300">now</p>
									</div>
								</div>
							</div>

							{/* Actions */}
							<div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/50 to-transparent">
								<div className="flex gap-3">
									<button
										onClick={() => setShowPreview(false)}
										className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-3 px-4 rounded-lg transition-colors">
										Edit
									</button>
									<button
										onClick={handleConfirmCreate}
										disabled={isSubmitting}
										className="flex-1 bg-purple-500 hover:bg-purple-600 disabled:bg-gray-400 text-white py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2">
										{isSubmitting ? (
											<>
												<div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
												Creating...
											</>
										) : (
											"Create Story"
										)}
									</button>
								</div>
							</div>
						</div>
					</div>
				</div>
			)}
		</div>
	);
}
