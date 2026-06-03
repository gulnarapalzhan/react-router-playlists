import { useParams, Link } from 'react-router-dom';
import { PLAYLISTS } from '../../data/playlists';
import './PlaylistDetailsPage.css';

export function PlaylistDetailsPage() {
  const { playlistId } = useParams<{ playlistId: string }>();
  const playlist = PLAYLISTS.find((p) => String(p.id) === playlistId);

  if (!playlist || !playlist.songs || playlist.songs.length === 0) {
    return (
      <div className="playlist-details-error">
        <h2>Такого плейлиста нет</h2>
      </div>
    );
  }

  return (
    <div className="playlist-details-page">
      <h1>{playlist.name}</h1>
      <p>
        Жанр:{' '}
        <Link to={`/playlists?genre=${encodeURIComponent(playlist.genre)}`}>
          {playlist.genre}
        </Link>
      </p>

      <h3>Список песен:</h3>
      <ol>
        {playlist.songs.map((song, index) => (
          <li key={index}>{song}</li> 
        ))}
      </ol>
    </div>
  );
}
