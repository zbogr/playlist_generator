import { type Track } from "../types";
import { TrackRow } from "./TrackRow";
import { formatDuration } from "../utils/format";

function Playlist({playlist, favorites, totalDuration, onRemove, onToggleFavorite}: {
  playlist: Track[];
  favorites: Set<string>;
  totalDuration: number;
  onRemove: (id: string) => void;
  onToggleFavorite: (id: string) => void;
}) {
  return (
    <div>
        <h2 className="text-xl font-semibold text-gray-800 p-4 text-center">
        Мій плейлист
        <span
          aria-live="polite"
          className=" flex ml-2 text-sm font-normal text-gray-600"
        >
          Кількість треків: {playlist.length}, Загальна тривалість:{" "}
          {formatDuration(totalDuration)} Улюблені треки: {favorites.size}
        </span>
      </h2>
      {playlist.length === 0 ? (
        <p className="text-gray-600 p-4">Плейлист порожній</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {playlist.map((track) => (
            <TrackRow
              key={track.id}
              track={track}
              onRemove={onRemove}
              favorite={favorites.has(track.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </ul>
        )}
    </div>
  )
}

export { Playlist }