import { Plus, Trash2, X } from 'lucide-react'
import { JournalEntry } from '@/types/journal'

interface SidebarProps {
  entries: JournalEntry[]
  currentEntry: JournalEntry | null
  onSelectEntry: (entry: JournalEntry) => void
  onCreateEntry: () => void
  onDeleteEntry: (id: string) => void
  isOpen: boolean
  onClose: () => void
}

export default function Sidebar({
  entries,
  currentEntry,
  onSelectEntry,
  onCreateEntry,
  onDeleteEntry,
  isOpen,
  onClose,
}: SidebarProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation()
    if (confirm('Are you sure you want to delete this entry?')) {
      onDeleteEntry(id)
    }
  }

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-80 bg-sand-50 dark:bg-sand-800
          border-r border-sand-200 dark:border-sand-700
          flex flex-col
          transform transition-transform duration-200 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Close button (mobile only) */}
        <div className="lg:hidden flex justify-end p-4 border-b border-sand-200 dark:border-sand-700">
          <button
            onClick={onClose}
            className="p-2 hover:bg-sand-100 dark:hover:bg-sand-700 rounded-lg transition-colors"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* New Entry Button */}
        <div className="p-4 border-b border-sand-200 dark:border-sand-700">
          <button
            onClick={() => {
              onCreateEntry()
              onClose()
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-rose-500 hover:bg-rose-600 text-white rounded-lg transition-colors font-medium"
          >
            <Plus className="w-5 h-5" />
            New Entry
          </button>
        </div>

        {/* Entries List */}
        <div className="flex-1 overflow-y-auto scrollbar-thin p-4">
          {entries.length === 0 ? (
            <div className="text-center text-sand-500 dark:text-sand-400 mt-8">
              <p className="text-sm">No entries yet.</p>
              <p className="text-sm mt-1">Create your first journal entry!</p>
            </div>
          ) : (
            <div className="space-y-2">
              {entries.map((entry) => (
                <div
                  key={entry.id}
                  onClick={() => {
                    onSelectEntry(entry)
                    onClose()
                  }}
                  className={`
                    group relative p-4 rounded-lg cursor-pointer transition-all
                    ${
                      currentEntry?.id === entry.id
                        ? 'bg-rose-100 dark:bg-rose-900/30 border-2 border-rose-300 dark:border-rose-700'
                        : 'bg-cream-100 dark:bg-sand-700/50 border-2 border-transparent hover:border-sand-300 dark:hover:border-sand-600'
                    }
                  `}
                >
                  <div className="flex justify-between items-start gap-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-sand-900 dark:text-cream-50 truncate mb-1">
                        {entry.title || 'Untitled'}
                      </h3>
                      <p className="text-sm text-sand-600 dark:text-sand-400">
                        {formatDate(entry.updatedAt)}
                      </p>
                      {entry.content && (
                        <p className="text-sm text-sand-600 dark:text-sand-400 mt-2 line-clamp-2">
                          {entry.content}
                        </p>
                      )}
                    </div>
                    <button
                      onClick={(e) => handleDelete(e, entry.id)}
                      className="opacity-0 group-hover:opacity-100 p-2 hover:bg-rose-200 dark:hover:bg-rose-800 rounded transition-all"
                      aria-label="Delete entry"
                    >
                      <Trash2 className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </>
  )
}
