import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
  const genreName = book.genre?.name || book.genreName || 'Uncategorized';
    const available =
        typeof book.availableCopies === 'number' ? book.availableCopies > 0 : true;

          return (
              <article>
                    <div>
                            <span>{genreName}</span>
                                    <span>{available ? 'Available' : 'Checked Out'}</span>
                                          </div>
                                                <h2>{book.title}</h2>
                                                      <p>Author: {book.author}</p>
                                                            {typeof book.availableCopies === 'number' && (
                                                                    <p>Available Copies: {book.availableCopies}</p>
                                                                          )}
                                                                                <Link to={`/books/${book.id}`}>View Details</Link>
                                                                                    </article>
                                                                                      );
                                                                                      }
                                                                                      