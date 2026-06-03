import { useSearchParams, Link } from 'react-router-dom';
import { PLAYLISTS } from '../../data/playlists'; 
import './PlaylistsPage.css';

export function PlaylistsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const searchName = searchParams.get('name') || '';
  const searchGenre = searchParams.get('genre') || '';

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const newParams = new URLSearchParams(searchParams);
    
    if (value) {
      newParams.set(name, value);
    } else {
      newParams.delete(name);
    }
    setSearchParams(newParams);
  };

  const filteredPlaylists = PLAYLISTS
    .filter((playlist) => playlist.genre !== 'Non Music')
    .filter((playlist) => playlist.name.toLowerCase().includes(searchName.toLowerCase()))
    .filter((playlist) => playlist.genre.toLowerCase().includes(searchGenre.toLowerCase()));

  return (
    <div className="playlists-page">
      <h1>Плейлисты</h1>
      
      <div className="filters">
        <input
          type="text"
          name="name"
          value={searchName}
          onChange={handleSearchChange}
          placeholder="Поиск по названию"
        />
        <input
          type="text"
          name="genre"
          value={searchGenre}
          onChange={handleSearchChange}
          placeholder="Поиск по жанру"
        />
      </div>

      <ul className="playlists-list">
        {filteredPlaylists.map((playlist) => (
          <li key={playlist.id}>
            <Link to={`/playlists/${playlist.id}`}>{playlist.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
