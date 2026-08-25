function SearchBar ({query, onQueryChange}: {query: string, onQueryChange: (value: string) => void}) {

    return (
        <input
        type="search"
        placeholder="Search tracks..."
        value={query}
        onChange={(e) => onQueryChange  (e.target.value)}
        className="w-auto p-2 m-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      />
    )
}

export {SearchBar}