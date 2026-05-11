import { useState } from 'react'

export function SearchBar() {
  const [query, setQuery] = useState<string>('')

  return (
    <input
      type="text"
      value={query}
      // e is the synthetic event — e.target.value is the current input value
      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
      placeholder="Search listings..."
    />
  )
}