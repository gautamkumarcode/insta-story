# Instagram Stories - Mobile Demo

A simplified version of the Instagram Stories feature built with Next.js, TypeScript, and Tailwind CSS. This application focuses on mobile-first design and provides a smooth story viewing experience.

## Features

✅ **Mobile-First Design**: Optimized for mobile devices with responsive design  
✅ **Horizontal Story List**: Scrollable list of stories with Instagram-like UI  
✅ **Story Viewer**: Full-screen story viewing experience  
✅ **Auto-Advance**: Stories automatically advance after 5 seconds  
✅ **Manual Navigation**: Tap left/right sides or swipe to navigate  
✅ **Progress Indicators**: Visual progress bars for each story  
✅ **Loading States**: Proper loading indicators and states  
✅ **Keyboard Support**: Arrow keys, spacebar, and escape key navigation  
✅ **Touch Gestures**: Swipe left/right for navigation  
✅ **External Data**: Stories loaded from JSON file  
✅ **No External Libraries**: Core functionality built without external dependencies  

## Getting Started

1. **Install dependencies:**
```bash
npm install
```

2. **Run the development server:**
```bash
npm run dev
```

3. **Open your browser:**
Navigate to [http://localhost:3000](http://localhost:3000)

## How to Use

### Desktop (for testing)
- **Arrow Keys**: Left/Right to navigate between stories
- **Spacebar**: Advance to next story
- **Escape**: Close story viewer
- **Mouse**: Click left/right sides of story to navigate

### Mobile (primary experience)
- **Tap**: Tap on any story from the horizontal list to start viewing
- **Swipe**: Swipe left/right to navigate between stories
- **Tap Navigation**: Tap left side (1/3 of screen) for previous, right side (2/3 of screen) for next
- **Auto-Advance**: Stories automatically advance after 5 seconds
- **Close**: Tap the X button to close story viewer

## Project Structure

```
my-app/
├── app/
│   ├── globals.css          # Global styles and custom classes
│   ├── layout.tsx           # Root layout with mobile viewport settings
│   └── page.tsx             # Main page component
├── components/
│   ├── StoryList.tsx        # Horizontal scrollable story list
│   └── StoryViewer.tsx      # Full-screen story viewer
│   └── CreateStoryForm.tsx      # Create Story 
├── types/
│   └── story.ts             # TypeScript interface for Story
├── utils/
│   └── imageHelper.ts         # for image handling
│   └── storyHelper.ts         # Helper functions for story
├── public/
│   └── stories.json         # Sample story data
└── package.json
```

## Story Data Format

Stories are loaded from `public/stories.json` with the following structure:

```json
{
  "id": 1,
  "username": "john_doe",
  "profileImage": "https://example.com/profile.jpg",
  "image": "https://example.com/story.jpg",
  "timestamp": "2h",
  "createdAt":38322,
  "expireyAt":38322
}
```

## Technical Implementation

- **Framework**: Next.js 15.5.4 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Images**: Next.js Image component with optimization
- **State Management**: React hooks (useState, useEffect)
- **Touch Handling**: Custom touch event handlers for swipe gestures
- **Auto-advance**: setInterval-based timer with progress tracking
- **Mobile Optimization**: Viewport meta tags, safe area handling, and touch-friendly UI

## Browser Support

- Modern mobile browsers (iOS Safari, Chrome Mobile, etc.)
- Desktop browsers for testing
- Touch and mouse input support
- Keyboard navigation support

## Development Notes

This project was built specifically for mobile devices but includes desktop support for development and testing. The design prioritizes touch interactions and mobile-first responsive design principles.

The implementation focuses on:
- Smooth animations and transitions
- Proper loading states
- Intuitive navigation patterns
- Performance optimization for mobile devices
- Clean, maintainable code structure
