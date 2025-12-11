# Quran Habit App 📖

A modern, full-featured web application built with Next.js to help users develop and maintain their Quran reading habits. Track your progress, take notes, bookmark pages, and listen to Quran recitations with a beautiful, responsive interface.

## ✨ Features

### 📊 Dashboard

- **Reading Statistics**: Track total pages read, chapters completed, and ayahs studied
- **Streak Tracking**: Monitor your reading consistency with daily streak counter
- **Visual Alerts**: Get notified when you haven't read for the day
- **Progress Overview**: See your Quran reading journey at a glance

### 📖 Quran Reading

- **Page-by-Page Navigation**: Browse through all 604 pages of the Quran
- **Surah Organization**: Verses grouped by Surah with clear chapter headings
- **Arabic Text**: Beautiful Uthmani script display
- **Translations**: Read verse translations alongside Arabic text
- **Juz Information**: Track which Juz you're reading

### 🎵 Audio Features

- **Recitation Playback**: Listen to Quran recitations for each ayah
- **Hover Controls**: Audio play/pause buttons appear on hover
- **Single Instance Playback**: Automatically stops previous audio when playing a new ayah
- **High-Quality Audio**: Husary 64kbps recitations from Quranic Audio mirrors

### 📝 Notes System

- **Ayah-Specific Notes**: Add personal notes to any verse
- **Edit & Update**: Modify your notes anytime
- **Keyboard Shortcuts**: Quick save with Ctrl+Enter
- **Persistent Storage**: All notes saved to your account

### 🔖 Bookmarks

- **Quick Bookmarking**: Save your current reading position
- **Visual Indicators**: Filled bookmark icon shows saved pages
- **Easy Access**: Return to bookmarked pages instantly

### 📚 Reading Plans

- **Custom Plans**: Create personalized reading schedules
- **Plan Management**: Add, edit, and track reading plans
- **Progress Tracking**: Mark completed reading sessions

### 🎨 User Interface

- **Dark Mode Support**: Beautiful dark theme for comfortable reading
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Modern UI Components**: Built with Radix UI and Tailwind CSS
- **Smooth Animations**: Polished transitions and interactions
- **Accessibility**: Keyboard navigation and screen reader support

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm, yarn, pnpm, or bun package manager

### Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd quran-habit-app
```

2. **Install dependencies**

```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

3. **Run the development server**

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

4. **Open your browser**

Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

## 📁 Project Structure

```
quran-habit-app/
├── src/
│   ├── app/                      # Next.js app directory
│   │   ├── auth/                 # Authentication pages
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── dashboard/            # Main dashboard
│   │   │   ├── bookmark/         # Bookmarks page
│   │   │   ├── note/             # Notes page
│   │   │   ├── quran/            # Quran reading pages
│   │   │   │   └── [pageId]/    # Dynamic page routes
│   │   │   ├── reading-plan/    # Reading plans
│   │   │   └── settings/         # User settings
│   │   ├── layout.tsx            # Root layout
│   │   └── page.tsx              # Home page
│   ├── components/               # React components
│   │   ├── ui/                   # UI components
│   │   │   ├── quran/            # Quran-specific components
│   │   │   │   ├── ayah-card.tsx
│   │   │   │   ├── audio-player.tsx
│   │   │   │   ├── pagination.tsx
│   │   │   │   ├── quran-filter.tsx
│   │   │   │   └── surah-card.tsx
│   │   │   ├── note/
│   │   │   ├── reading-plan/
│   │   │   └── ... (other UI components)
│   │   └── app-sidebar.tsx
│   ├── contexts/                 # React contexts
│   │   └── audio-context.tsx    # Global audio state management
│   ├── hooks/                    # Custom React hooks
│   │   ├── use-api.ts           # API integration hook
│   │   ├── use-mobile.tsx       # Mobile detection
│   │   └── use-user.tsx         # User authentication
│   ├── interfaces/               # TypeScript interfaces
│   │   ├── app/                  # App-level interfaces
│   │   └── components/           # Component interfaces
│   ├── lib/                      # Utility libraries
│   │   ├── axios.ts             # Axios configuration
│   │   ├── helpers.ts           # Helper functions
│   │   └── utils.ts             # Utility functions
│   └── constants/                # App constants
├── public/                       # Static assets
├── components.json               # Shadcn UI config
├── next.config.ts                # Next.js configuration
├── tailwind.config.ts            # Tailwind CSS config
├── tsconfig.json                 # TypeScript config
└── package.json                  # Project dependencies
```

## 🛠️ Tech Stack

### Frontend Framework

- **Next.js 15**: React framework with App Router
- **React 19**: Latest React features
- **TypeScript**: Type-safe development

### UI & Styling

- **Tailwind CSS**: Utility-first CSS framework
- **Lucide Icons**: Beautiful icon library
- **shadcn/ui**: Re-usable component collection

### State Management

- **React Context**: Global state for audio playback
- **Custom Hooks**: Reusable logic for API calls and user management

### API Integration

- **Axios**: HTTP client for API requests
- **Custom useApi Hook**: Simplified data fetching with loading states

### Audio

- **HTML5 Audio API**: Native audio playback
- **Quranic Audio**: High-quality recitations from mirrors.quranicaudio.com
