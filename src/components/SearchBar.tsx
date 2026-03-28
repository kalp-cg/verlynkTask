import { useState } from 'react'
import type { FormEvent } from 'react'

interface SearchBarProps {
  isLoading: boolean
  onSearch: (term: string) => Promise<void>
  onClear: () => void
}

export function SearchBar({ isLoading, onSearch, onClear }: SearchBarProps) {
  const [term, setTerm] = useState('')

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    await onSearch(term)
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={term}
        onChange={(event) => setTerm(event.target.value)}
        placeholder="Try: AI startups, IPL, stock market, climate policy"
        aria-label="Search news by keyword"
      />
      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Searching...' : 'Search'}
      </button>
      <button
        type="button"
        className="ghost"
        onClick={() => {
          setTerm('')
          onClear()
        }}
      >
        Clear
      </button>
    </form>
  )
}
