import type { Track } from "../types"
import { formatDuration } from "../utils/format"

function TrackRow({
  track,
  onAdd,
  onRemove,
  favorite,
  onToggleFavorite,
}: {
  track: Track;
  onAdd?: (track: Track) => void;
  onRemove?: (id: string) => void;
  favorite?: boolean;
  onToggleFavorite?: (id: string) => void;
}) {
  return (
    <li className="bg-gray-100 rounded-lg p-3 gap-2 flex items-center justify-between">
      <span className="font-semibold">{track.title}</span>
      <span className="text-gray-600">{track.artist}</span>
      <span className="text-gray-500">{formatDuration(track.duration)}</span>
      {onAdd && (
        <button
          onClick={() => onAdd(track)}
          className="bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600"
        >
          Додати
        </button>
      )}
      {onRemove && (
        <button
          onClick={() => onRemove(track.id)}
          className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
        >
          Видалити
        </button>
      )}
      {onToggleFavorite && (
        <button
          onClick={() => onToggleFavorite(track.id)}
          aria-label={
            favorite
              ? `Прибрати ${track.title} з улюблених`
              : `Додати ${track.title} в улюблені`
          }
          className={favorite ? "text-yellow-500" : "text-gray-500"}
        >
          {favorite ? "★" : "☆"}
        </button>
      )}
    </li>
  )
}

export { TrackRow };
