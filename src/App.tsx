import { catalog } from "./data/catalog";
import { useState } from "react";
import { useMemo } from "react";
import { SearchBar } from "./components/SearchBar";
import { Playlist } from "./components/Playlist";
import { TrackResults } from "./components/TrackResults";
import type { Track } from "./types";

function App() {
  const [query, setQuery] = useState("");
  const q = query.toLowerCase();
  const [playlist, setPlaylist] = useState<Set<string>>(new Set());
  const results = catalog.filter(
    (track) =>
      track.title.toLowerCase().includes(q) ||
      track.artist.toLowerCase().includes(q),
  );
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const onAdd = (track: Track) => {
    setPlaylist((prev) => {
      const next = new Set(prev);
      next.add(track.id);
      return next;
    });
  };
  const removeTrackFromPlaylist = (id: string) => {
    setPlaylist((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };
  const totalDuration = useMemo(() => {
    return Array.from(playlist).reduce((sum, id) => {
      const track = catalog.find((track) => track.id === id);
      return sum + (track?.duration || 0);
    }, 0);
  }, [playlist]);
  function toggleFavorite(id: string) {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  return (
    <main className="min-h-svh flex flex-col items-center justify-center">
      <h1 className="text-2xl font-bold text-gray-900 p-4">
        Генератор плейлистів
      </h1>
      <SearchBar query={query} onQueryChange={setQuery} />
      <TrackResults
        results={results}
        favorites={favorites}
        playlistIds={playlist}
        onAdd={onAdd}
        onToggleFavorite={toggleFavorite}
      />
      <hr className="my-4 w-full border-gray-300" />
      <Playlist
        playlist={catalog.filter((track) => playlist.has(track.id))}
        favorites={favorites}
        totalDuration={totalDuration}
        onRemove={removeTrackFromPlaylist}
        onToggleFavorite={toggleFavorite}
      />
    </main>
  );
}

export default App;
