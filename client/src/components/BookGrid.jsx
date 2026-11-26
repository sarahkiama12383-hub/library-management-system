import { useEffect, useState } from 'react';
import BookCard from './BookCard';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function BookGrid({ genreId = '', search = '', sortBy = 'title' }) {
  const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
      const [error, setError] = useState('');

        useEffect(() => {
            const controller = new AbortController();

                async function fetchBooks() {
                      setLoading(true);
                            setError('');

                                  try {
                                          const params = new URLSearchParams();
                                                  if (genreId) params.set('genreId', genreId);
                                                          if (search) params.set('search', search);

                                                                  const queryString = params.toString();
                                                                          const url = `${API_URL}/books${queryString ? `?${queryString}` : ''}`;

                                                                                  const response = await fetch(url, { signal: controller.signal });
                                                                                          if (!response.ok) {
                                                                                                    throw new Error(`Failed to fetch books (${response.status})`);
                                                                                                            }

                                                                                                                    const data = await response.json();
                                                                                                                            const list = Array.isArray(data) ? data : data.data || data.books || [];
                                                                                                                                    setBooks(list);
                                                                                                                                          } catch (err) {
                                                                                                                                                  if (err.name !== 'AbortError') {
                                                                                                                                                            setError(err.message || 'Unable to load books.');
                                                                                                                                                                    }
                                                                                                                                                                          } finally {
                                                                                                                                                                                  if (!controller.signal.aborted) {
                                                                                                                                                                                            setLoading(false);
                                                                                                                                                                                                    }
                                                                                                                                                                                                          }
                                                                                                                                                                                                              }

                                                                                                                                                                                                                  fetchBooks();
                                                                                                                                                                                                                      return () => controller.abort();
                                                                                                                                                                                                                        }, [genreId, search]);

                                                                                                                                                                                                                          const sortedBooks = [...books].sort((a, b) => {
                                                                                                                                                                                                                              const first = (a[sortBy] || '').toString().toLowerCase();
                                                                                                                                                                                                                                  const second = (b[sortBy] || '').toString().toLowerCase();
                                                                                                                                                                                                                                      return first.localeCompare(second);
                                                                                                                                                                                                                                        });

                                                                                                                                                                                                                                          if (loading) {
                                                                                                                                                                                                                                              return (
                                                                                                                                                                                                                                                    <div aria-busy="true">
                                                                                                                                                                                                                                                            <p>Loading books...</p>
                                                                                                                                                                                                                                                                  </div>
                                                                                                                                                                                                                                                                      );
                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                          if (error) {
                                                                                                                                                                                                                                                                              return <p role="alert">{error}</p>;
                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                  if (sortedBooks.length === 0) {
                                                                                                                                                                                                                                                                                      return <p>No books found.</p>;
                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                          return (
                                                                                                                                                                                                                                                                                              <div>
                                                                                                                                                                                                                                                                                                    {sortedBooks.map((book) => (
                                                                                                                                                                                                                                                                                                            <BookCard key={book.id} book={book} />
                                                                                                                                                                                                                                                                                                                  ))}
                                                                                                                                                                                                                                                                                                                      </div>
                                                                                                                                                                                                                                                                                                                        );
                                                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                                                        