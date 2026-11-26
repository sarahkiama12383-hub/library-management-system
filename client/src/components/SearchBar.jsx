import { useEffect, useState } from 'react';

export default function SearchBar({ value = '', onSearch }) {
  const [query, setQuery] = useState(value);

    useEffect(() => {
        setQuery(value);
          }, [value]);

            useEffect(() => {
                const timeoutId = setTimeout(() => {
                      onSearch(query.trim());
                          }, 300);

                              return () => clearTimeout(timeoutId);
                                }, [query, onSearch]);

                                  return (
                                      <div>
                                            <label htmlFor="search-input">Search by title or author</label>
                                                  <input
                                                          id="search-input"
                                                                  type="text"
                                                                          value={query}
                                                                                  onChange={(e) => setQuery(e.target.value)}
                                                                                          placeholder="Search by title or author..."
                                                                                                />
                                                                                                    </div>
                                                                                                      );
                                                                                                      }
                                                                                                      