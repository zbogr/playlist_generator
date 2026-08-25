import { type Track } from "../types";
import { TrackRow } from "./TrackRow";

function TrackResults({
  results,
  favorites,
  playlistIds,
  onAdd,
  onToggleFavorite,
}: {
  results: Track[];
  favorites: Set<string>;
  playlistIds: Set<string>;
  onAdd: (track: Track) => void;
  onToggleFavorite: (id: string) => void;
}) {
  return (
    <ul className="flex flex-col gap-2">
      {results.map((track) => {
        const inPlaylist = playlistIds.has(track.id);
        return (
          <TrackRow
            key={track.id}
            track={track}
            onAdd={inPlaylist ? undefined : onAdd}
            favorite={favorites.has(track.id)}
            onToggleFavorite={onToggleFavorite}
          />
        );
      })}
    </ul>
  );
}

export { TrackResults };
