import { createContext, useContext, useEffect, useReducer } from 'react';

const STORAGE_KEY = 'library_reading_list';

const ReadingListContext = createContext(null);

function loadInitialItems() {
  try {
      const raw = localStorage.getItem(STORAGE_KEY);
          if (!raw) return [];
              const parsed = JSON.parse(raw);
                  return Array.isArray(parsed) ? parsed : [];
                    } catch {
                        return [];
                          }
                          }

                          function readingListReducer(state, action) {
                            switch (action.type) {
                                case 'ADD_BOOK': {
                                      const book = action.payload;
                                            if (!book || !book.id) return state;
                                                  const exists = state.some((item) => item.id === book.id);
                                                        if (exists) return state;
                                                              return [...state, book];
                                                                  }
                                                                      case 'REMOVE_BOOK': {
                                                                            const bookId = action.payload;
                                                                                  return state.filter((item) => item.id !== bookId);
                                                                                      }
                                                                                          case 'CLEAR_LIST': {
                                                                                                return [];
                                                                                                    }
                                                                                                        default:
                                                                                                              return state;
                                                                                                                }
                                                                                                                }

                                                                                                                export function ReadingListProvider({ children }) {
                                                                                                                  const [items, dispatch] = useReducer(readingListReducer, undefined, loadInitialItems);

                                                                                                                    useEffect(() => {
                                                                                                                        try {
                                                                                                                              localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
                                                                                                                                  } catch {
                                                                                                                                        // Ignore storage quota or private mode write errors
                                                                                                                                            }
                                                                                                                                              }, [items]);

                                                                                                                                                const addBook = (book) => dispatch({ type: 'ADD_BOOK', payload: book });
                                                                                                                                                  const removeBook = (id) => dispatch({ type: 'REMOVE_BOOK', payload: id });
                                                                                                                                                    const clearList = () => dispatch({ type: 'CLEAR_LIST' });

                                                                                                                                                      return (
                                                                                                                                                          <ReadingListContext.Provider
                                                                                                                                                                value={{
                                                                                                                                                                        items,
                                                                                                                                                                                readingList: items,
                                                                                                                                                                                        count: items.length,
                                                                                                                                                                                                dispatch,
                                                                                                                                                                                                        addBook,
                                                                                                                                                                                                                removeBook,
                                                                                                                                                                                                                        clearList,
                                                                                                                                                                                                                              }}
                                                                                                                                                                                                                                  >
                                                                                                                                                                                                                                        {children}
                                                                                                                                                                                                                                            </ReadingListContext.Provider>
                                                                                                                                                                                                                                              );
                                                                                                                                                                                                                                              }

                                                                                                                                                                                                                                              export function useReadingList() {
                                                                                                                                                                                                                                                const ctx = useContext(ReadingListContext);
                                                                                                                                                                                                                                                  if (!ctx) {
                                                                                                                                                                                                                                                      throw new Error('useReadingList must be used within a ReadingListProvider');
                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                          return ctx;
                                                                                                                                                                                                                                                          }

                                                                                                                                                                                                                                                          export default ReadingListContext;
                                                                                                                                                                                                                                                          