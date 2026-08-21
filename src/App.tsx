import { TrackRow } from "./components/TrackRow"
import type { Track } from "./types"
import { catalog } from "./data/catalog"
import { useState } from "react"
import { formatDuration } from "./utils/format"


function App() {
  const [query, setQuery] = useState('')
  const q = query.toLowerCase()
  const results = catalog.filter(track => track.title.toLowerCase().includes(q) || track.artist.toLowerCase().includes(q))
  const [playlist, setPlaylist] = useState<Track[]>([])
  const addToPlaylist = (track: Track) => {
    setPlaylist(prev => 
      prev.some(t => t.id === track.id) ? prev : [...prev, track],
    )
  }
  const removeFromPlaylist = (id: string) => {
    setPlaylist(prev => prev.filter(track => track.id !== id))
  }
  const totalDuration = playlist.reduce((sum, track) => sum + track.duration, 0)
  const [favorites, setFavorites] = useState<Set<string>>(new Set())
  function toggleFavorite(id: string) {
    setFavorites(prev => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }
  return (
    <main className="min-h-svh flex flex-col items-center justify-center">
      <h1 className="text-2xl font-bold text-gray-900 p-4">Генератор плейлистів</h1>
      <input
        type="search"
        placeholder="Search tracks..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-auto p-2 m-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      />
      <ul className="flex flex-col gap-2">
        {results.map((track) => (
          <TrackRow key={track.id} track={track} onAdd={addToPlaylist} favorite={favorites.has(track.id)} onToggleFavorite={toggleFavorite} />
        ))}
      </ul>
      <h2 className="text-xl font-semibold text-gray-800 p-4 text-center">Мій плейлист
        <span aria-live="polite" className=" flex ml-2 text-sm font-normal text-gray-600">
          Кількість треків: {playlist.length}, Загальна тривалість: {formatDuration(totalDuration)} Улюблені треки: {favorites.size}
        </span>
      </h2>
      {playlist.length === 0 ? (
        <p className="text-gray-600 p-4">Плейлист порожній</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {playlist.map((track) => (
            <TrackRow key={track.id} track={track} onRemove={removeFromPlaylist} favorite={favorites.has(track.id)} onToggleFavorite={toggleFavorite} />
          ))}
        </ul>
      )}
    </main>
  )
}

export default App
