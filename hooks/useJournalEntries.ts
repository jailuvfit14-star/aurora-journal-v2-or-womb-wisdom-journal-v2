import { useState, useEffect } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { JournalEntry } from '@/types/journal'

export function useJournalEntries() {
  const [entries, setEntries, isInitialized] = useLocalStorage<JournalEntry[]>('journal-entries', [])
  const [currentEntry, setCurrentEntry] = useState<JournalEntry | null>(null)

  useEffect(() => {
    if (isInitialized && entries.length > 0 && !currentEntry) {
      setCurrentEntry(entries[0])
    }
  }, [isInitialized, entries, currentEntry])

  const createEntry = (title?: string, content?: string) => {
    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      title: title || 'Untitled Entry',
      content: content || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    setEntries([newEntry, ...entries])
    setCurrentEntry(newEntry)
    return newEntry
  }

  const updateEntry = (id: string, updates: Partial<JournalEntry>) => {
    const updatedEntries = entries.map(entry =>
      entry.id === id
        ? { ...entry, ...updates, updatedAt: new Date().toISOString() }
        : entry
    )
    setEntries(updatedEntries)

    if (currentEntry?.id === id) {
      setCurrentEntry({ ...currentEntry, ...updates, updatedAt: new Date().toISOString() })
    }
  }

  const deleteEntry = (id: string) => {
    const filteredEntries = entries.filter(entry => entry.id !== id)
    setEntries(filteredEntries)

    if (currentEntry?.id === id) {
      setCurrentEntry(filteredEntries.length > 0 ? filteredEntries[0] : null)
    }
  }

  return {
    entries,
    currentEntry,
    setCurrentEntry,
    createEntry,
    updateEntry,
    deleteEntry,
  }
}
