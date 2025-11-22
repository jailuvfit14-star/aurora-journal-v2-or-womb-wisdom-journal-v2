import { useState, useEffect } from 'react'
import { JournalEntry } from '@/types/journal'
import { BookOpen } from 'lucide-react'

interface EditorProps {
  entry: JournalEntry | null
  onUpdateEntry: (id: string, updates: Partial<JournalEntry>) => void
  onCreateEntry: () => void
}

export default function Editor({ entry, onUpdateEntry, onCreateEntry }: EditorProps) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  useEffect(() => {
    if (entry) {
      setTitle(entry.title)
      setContent(entry.content)
    }
  }, [entry])

  const handleTitleChange = (newTitle: string) => {
    setTitle(newTitle)
    if (entry) {
      onUpdateEntry(entry.id, { title: newTitle })
    }
  }

  const handleContentChange = (newContent: string) => {
    setContent(newContent)
    if (entry) {
      onUpdateEntry(entry.id, { content: newContent })
    }
  }

  if (!entry) {
    return (
      <main className="flex-1 flex items-center justify-center bg-cream-50 dark:bg-sand-900 p-8">
        <div className="text-center max-w-md">
          <BookOpen className="w-16 h-16 mx-auto mb-4 text-rose-300 dark:text-rose-700" />
          <h2 className="text-2xl font-serif font-semibold text-sand-800 dark:text-sand-200 mb-2">
            Welcome to Aurora Journal
          </h2>
          <p className="text-sand-600 dark:text-sand-400 mb-6">
            Start your journaling journey by creating your first entry.
          </p>
          <button
            onClick={onCreateEntry}
            className="px-6 py-3 bg-rose-500 hover:bg-rose-600 text-white rounded-lg transition-colors font-medium"
          >
            Create Your First Entry
          </button>
        </div>
      </main>
    )
  }

  return (
    <main className="flex-1 flex flex-col bg-cream-50 dark:bg-sand-900 overflow-hidden">
      <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full p-6 md:p-8 lg:p-12">
        {/* Title Input */}
        <input
          type="text"
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          placeholder="Entry title..."
          className="text-3xl md:text-4xl font-serif font-bold mb-6 bg-transparent border-none outline-none text-sand-900 dark:text-cream-50 placeholder-sand-400 dark:placeholder-sand-600"
        />

        {/* Date Display */}
        <div className="text-sm text-sand-500 dark:text-sand-500 mb-6">
          {new Date(entry.updatedAt).toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </div>

        {/* Content Textarea */}
        <textarea
          value={content}
          onChange={(e) => handleContentChange(e.target.value)}
          placeholder="Write your thoughts here... You can use markdown formatting."
          className="flex-1 bg-transparent border-none outline-none resize-none text-lg leading-relaxed text-sand-800 dark:text-cream-100 placeholder-sand-400 dark:placeholder-sand-600 scrollbar-thin font-serif"
        />

        {/* Markdown hint */}
        <div className="mt-4 text-xs text-sand-400 dark:text-sand-600 text-center">
          Markdown supported: **bold**, *italic*, # headings, - lists
        </div>
      </div>
    </main>
  )
}
