# My Activities - Personal Activity Tracker

A single-user, mobile-first, offline-first personal web application for managing favorite activities, reflecting on past experiences, and keeping wishlists. This is a calm, intentional, and private tool designed to feel like a personal notebook.

## Features

- **Activity Management**: Create and organize your favorite activities with custom emojis
- **Journey Logs**: Document experiences with:
  - Title and detailed reflection text
  - Satisfaction level (1-10 scale)
  - Photo and video attachments
  - Automatic timestamps
- **Wishlists**: Keep track of future ideas and things you want to try for each activity
- **Offline-First**: All data stored locally in your browser using IndexedDB
- **Mobile-Optimized**: Designed for touch interactions with generous spacing and large tap targets
- **Privacy-Focused**: No server, no cloud, no tracking - your data never leaves your device

## Technology Stack

- **React 18** with TypeScript for type safety
- **Vite** for fast development and optimized builds
- **Tailwind CSS** for minimal, calm styling
- **Dexie.js** for IndexedDB storage with a clean API
- **UUID** for generating unique identifiers

## Data Model

### Activity
```typescript
{
  id: string;           // UUID
  title: string;        // Activity name
  emoji?: string;       // Optional emoji
  createdAt: Date;      // Creation timestamp
}
```

### JourneyLog
```typescript
{
  id: string;                    // UUID
  activityId: string;            // Foreign key to Activity
  title: string;                 // Log title
  reflection: string;            // Long-form reflection text
  satisfactionLevel: number;     // 1-10 rating
  media: MediaItem[];            // Array of images/videos
  createdAt: Date;               // Creation timestamp
}
```

### WishlistItem
```typescript
{
  id: string;           // UUID
  activityId: string;   // Foreign key to Activity
  title: string;        // Item title
  notes: string;        // Additional notes
  createdAt: Date;      // Creation timestamp
}
```

### MediaItem
```typescript
{
  type: 'image' | 'video';
  data: string;         // base64-encoded data URL
}
```

## Database Structure

The app uses Dexie.js to manage an IndexedDB database with three tables:

- **activities**: Indexed by `id` and `createdAt`
- **journeyLogs**: Indexed by `id`, `activityId`, and `createdAt`
- **wishlistItems**: Indexed by `id`, `activityId`, and `createdAt`

All data access goes through service functions in `src/services/` rather than directly from components, maintaining clean separation of concerns.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ActivityCard.tsx
│   ├── AddActivityModal.tsx
│   ├── AddJourneyLogModal.tsx
│   ├── AddWishlistModal.tsx
│   ├── JourneyLogCard.tsx
│   ├── JourneyLogDetailModal.tsx
│   ├── JourneySection.tsx
│   ├── WishlistItemCard.tsx
│   └── WishlistSection.tsx
├── db/                  # Database configuration
│   └── database.ts      # Dexie setup and schema
├── hooks/               # Custom React hooks
│   ├── useActivities.ts
│   ├── useJourneyLogs.ts
│   └── useWishlist.ts
├── pages/               # Page components
│   ├── Home.tsx
│   └── ActivityDetail.tsx
├── services/            # Data access layer
│   ├── activityService.ts
│   ├── journeyLogService.ts
│   └── wishlistService.ts
├── types/               # TypeScript type definitions
│   └── index.ts
├── App.tsx              # Root component
├── main.tsx             # Application entry point
└── index.css            # Global styles with Tailwind
```

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+ (required by Vite)
- npm 10.8+

### Installation

1. Clone or download this repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173` (or another port if 5173 is in use).

### Production Build

Build the app for production:

```bash
npm run build
```

The optimized files will be in the `dist/` directory. You can preview the production build with:

```bash
npm run preview
```

## How It Works

### Data Persistence

All data is stored locally in your browser's IndexedDB using Dexie.js. This means:

- **No internet required** after the initial page load
- **Data persists** across browser sessions
- **Privacy guaranteed** - nothing is sent to any server
- **Fast performance** - all operations are local

### Media Storage

When you upload images or videos to journey logs, they are:

1. Read from your device using the File API
2. Converted to base64-encoded data URLs
3. Stored directly in IndexedDB alongside the journey log

This approach keeps everything self-contained and offline-capable, though it does mean large media files will increase your browser's storage usage.

### Navigation

The app uses a simple component-based navigation system rather than a router, keeping the bundle size small and the offline experience reliable.

## Design Philosophy

This app is intentionally minimal and calm:

- **No dashboards or analytics** - just your data
- **No gamification** - no streaks, badges, or points
- **No notifications** - check in when you want
- **No social features** - this is for you alone
- **No distractions** - clean, focused interface

The UI uses a muted color palette ("calm" grays), generous spacing, and simple typography to create a peaceful, distraction-free experience.

## Browser Compatibility

The app works in modern browsers that support:
- IndexedDB
- ES2020+ JavaScript features
- CSS Grid and Flexbox

Tested in:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## Data Management

### Backup

Your data is stored in your browser's IndexedDB. To back it up:
1. Use your browser's developer tools to export the database
2. Or use a browser extension designed for IndexedDB backup

### Clearing Data

To clear all data:
1. Open browser developer tools (F12)
2. Go to Application/Storage tab
3. Find IndexedDB → PersonalActivitiesDB
4. Delete the database

Or clear your browser's site data for this application.

## License

This is a personal project. Feel free to use and modify as needed.

## Future Considerations

This app is intentionally feature-complete as specified. However, if you want to extend it, consider:

- Export/import functionality for data portability
- Search and filtering capabilities
- Tags or categories for activities
- Dark mode toggle
- Progressive Web App (PWA) manifest for installation

Remember: the goal is to stay calm and minimal. Only add features that truly serve the core purpose.
