'use client'

import { useState, useEffect } from 'react'
import Sidebar from '@/components/Sidebar'
import Editor from '@/components/Editor'
import Header from '@/components/Header'
import { useJournalEntries } from '@/hooks/useJournalEntries'
import { useTheme } from '@/hooks/useTheme'

export default function Home() {
  const { theme, toggleTheme } = useTheme()
  const {
    entries,
    currentEntry,
    setCurrentEntry,
    createEntry,
    updateEntry,
    deleteEntry,
  } = useJournalEntries()

  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <Header
        theme={theme}
        toggleTheme={toggleTheme}
        onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      <div className="flex-1 flex overflow-hidden">
        <Sidebar
          entries={entries}
          currentEntry={currentEntry}
          onSelectEntry={setCurrentEntry}
          onCreateEntry={createEntry}
          onDeleteEntry={deleteEntry}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        <Editor
          entry={currentEntry}
          onUpdateEntry={updateEntry}
          onCreateEntry={createEntry}
        />
      </div>
    </div>
  )
}
