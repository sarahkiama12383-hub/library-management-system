import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function BookDetail() {
  const { id } = useParams();
    const [book, setBook] = useState(null);
      const [loading, setLoading] = useState(true);
        const [error, setError] = useState('');

          useEffect(() => {
              async function fetchBook() {
                    setLoading(true);
                          setError('');

                                try {
                                        const response = await fetch(`${API_URL}/books/${id}`);
                                                if (!response.ok) {
                                                          throw new Error(response.status === 404 ? 'Book not found.' : `Error ${response.status}`);
                                                                  }

                                                                          const data = await response.json();
                                                                                  setBook(data.data || data);
                                                                                        } catch (err) {
                                                                                                setError(err.message || 'Failed to load book details.');
                                                                                                      } finally {
                                                                                                              setLoading(false);
                                                                                                                    }
                                                                                                                        }

                                                                                                                            if (id) fetchBook();
                                                                                                                              }, [id]);

                                                                                                                                return (
                                                                                                                                    <main>
                                                                                                                                          <Link to="/">Back to Catalog</Link>

                                                                                                                                                {loading && <p>Loading book details...</p>}
                                                                                                                                                      {error && <p role="alert">{error}</p>}

                                                                                                                                                            {!loading && !error && book && (
                                                                                                                                                                    <article>
                                                                                                                                                                              <h1>{book.title}</h1>
                                                                                                                                                                                        <p>Author: {book.author}</p>
                                                                                                                                                                                                  {book.genre?.name && <p>Genre: {book.genre.name}</p>}
                                                                                                                                                                                                            {book.isbn && <p>ISBN: {book.isbn}</p>}
                                                                                                                                                                                                                      {typeof book.totalCopies === 'number' && <p>Total Copies: {book.totalCopies}</p>}
                                                                                                                                                                                                                                {typeof book.availableCopies === 'number' && (
                                                                                                                                                                                                                                            <p>Available Copies: {book.availableCopies}</p>
                                                                                                                                                                                                                                                      )}
                                                                                                                                                                                                                                                                {book.description && <p>{book.description}</p>}
                                                                                                                                                                                                                                                                        </article>
                                                                                                                                                                                                                                                                              )}
                                                                                                                                                                                                                                                                                  </main>
                                                                                                                                                                                                                                                                                    );
                                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                                    