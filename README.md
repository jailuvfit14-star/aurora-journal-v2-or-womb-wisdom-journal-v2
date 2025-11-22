# Aurora Journal

A beautiful, minimalist journaling web app built with Next.js, TypeScript, and TailwindCSS.

## Features

- ✨ Clean and intuitive interface
- 📝 Markdown-ready editor
- 🌓 Light and dark theme support
- 💾 localStorage for data persistence
- 📱 Fully responsive design
- 🎨 Soft earth-tone color palette
- ✏️ Create, edit, and delete journal entries
- 🔍 View all your entries in the sidebar

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **TailwindCSS** - Styling
- **localStorage** - Data persistence
- **Lucide React** - Beautiful icons

## Project Structure

```
aurora-journal/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main page
│   └── globals.css         # Global styles
├── components/
│   ├── Header.tsx          # App header with theme toggle
│   ├── Sidebar.tsx         # Entry list sidebar
│   └── Editor.tsx          # Markdown editor
├── hooks/
│   ├── useJournalEntries.ts  # Journal CRUD operations
│   ├── useLocalStorage.ts    # localStorage hook
│   └── useTheme.ts           # Theme management
├── types/
│   └── journal.ts          # TypeScript types
└── package.json
```

## Usage

1. Click "New Entry" to create a journal entry
2. Edit the title and content in the editor
3. Your entries auto-save as you type
4. Toggle between light and dark themes
5. Delete entries by hovering and clicking the trash icon
6. All data is stored locally in your browser

Enjoy journaling! 🌸
