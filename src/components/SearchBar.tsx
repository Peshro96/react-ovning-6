interface SearchBarProps {
  search: string
  setSearch: (value: string) => void
}

function SearchBar({ search, setSearch }: SearchBarProps) {
  return (
    <input
      type="text"
      placeholder="Sök användare..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{ padding: '8px', fontSize: '16px', width: '100%', marginBottom: '20px' }}
    />
  )
}

export default SearchBar