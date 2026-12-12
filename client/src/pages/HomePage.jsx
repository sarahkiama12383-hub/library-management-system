import { useEffect, useState } from 'react';
import SearchBar from '../components/SearchBar';
import BookGrid from '../components/BookGrid';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function HomePage() {
  const [search, setSearch] = useState('');
    const [genreId, setGenreId] = useState('');
      const [sortBy, setSortBy] = useState('title');
        const [genres, setGenres] = useState([]);

          useEffect(() => {
              async function fetchGenres() {
                    try {
                            const response = await fetch(`${API_URL}/genres`);
                                    if (response.ok) {
                                              const data = await response.json();
                                                        setGenres(Array.isArray(data) ? data : data.data || data.genres || []);
                                                                }
                                                                      } catch {
                                                                              // Keep filter dropdown functional even if /genres is unreachable
                                                                                    }
                                                                                        }

                                                                                            fetchGenres();
                                                                                              }, []);

                                                                                                return (
                                                                                                    <main>
                                                                                                          <h1>Resource Catalog</h1>

                                                                                                                <div>
                                                                                                                        <SearchBar value={search} onSearch={setSearch} />

                                                                                                                                <div>
                                                                                                                                          <label htmlFor="genre-filter">Genre</label>
                                                                                                                                                    <select
                                                                                                                                                                id="genre-filter"
                                                                                                                                                                            value={genreId}
                                                                                                                                                                                        onChange={(e) => setGenreId(e.target.value)}
                                                                                                                                                                                                  >
                                                                                                                                                                                                              <option value="">All Genres</option>
                                                                                                                                                                                                                          {genres.map((genre) => (
                                                                                                                                                                                                                                        <option key={genre.id} value={genre.id}>
                                                                                                                                                                                                                                                        {genre.name}
                                                                                                                                                                                                                                                                      </option>
                                                                                                                                                                                                                                                                                  ))}
                                                                                                                                                                                                                                                                                            </select>
                                                                                                                                                                                                                                                                                                    </div>

                                                                                                                                                                                                                                                                                                            <div>
                                                                                                                                                                                                                                                                                                                      <label htmlFor="sort-select">Sort by</label>
                                                                                                                                                                                                                                                                                                                                <select
                                                                                                                                                                                                                                                                                                                                            id="sort-select"
                                                                                                                                                                                                                                                                                                                                                        value={sortBy}
                                                                                                                                                                                                                                                                                                                                                                    onChange={(e) => setSortBy(e.target.value)}
                                                                                                                                                                                                                                                                                                                                                                              >
                                                                                                                                                                                                                                                                                                                                                                                          <option value="title">Title</option>
                                                                                                                                                                                                                                                                                                                                                                                                      <option value="author">Author</option>
                                                                                                                                                                                                                                                                                                                                                                                                                </select>
                                                                                                                                                                                                                                                                                                                                                                                                                        </div>
                                                                                                                                                                                                                                                                                                                                                                                                                              </div>

                                                                                                                                                                                                                                                                                                                                                                                                                                    <BookGrid genreId={genreId} search={search} sortBy={sortBy} />
                                                                                                                                                                                                                                                                                                                                                                                                                                        </main>
                                                                                                                                                                                                                                                                                                                                                                                                                                          );
                                                                                                                                                                                                                                                                                                                                                                                                                                          }
                                                                                                                                                                                                                                                                                                                                                                                                                                          