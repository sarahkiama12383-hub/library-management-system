import { Route, Routes } from 'react-router-dom';
import { ReadingListProvider } from './context/ReadingListContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import BookDetail from './pages/BookDetail';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ReadingListPage from './pages/ReadingListPage';
import SpaceBookingPage from './pages/SpaceBookingPage';
import AdminBorrowRequests from './pages/admin/AdminBorrowRequests';
import AdminBookings from './pages/admin/AdminBookings';

export default function App() {
  return (
      <ReadingListProvider>
            <Navbar />
                  <Routes>
                          <Route path="/" element={<HomePage />} />
                                  <Route path="/books/:id" element={<BookDetail />} />
                                          <Route path="/login" element={<LoginPage />} />
                                                  <Route path="/register" element={<RegisterPage />} />
                                                          <Route path="/reading-list" element={<ReadingListPage />} />
                                                                  <Route
                                                                            path="/bookings"
                                                                                      element={
                                                                                                  <ProtectedRoute>
                                                                                                                <SpaceBookingPage />
                                                                                                                            </ProtectedRoute>
                                                                                                                                      }
                                                                                                                                              />
                                                                                                                                                      <Route
                                                                                                                                                                path="/admin/borrow-requests"
                                                                                                                                                                          element={
                                                                                                                                                                                      <ProtectedRoute>
                                                                                                                                                                                                    <AdminBorrowRequests />
                                                                                                                                                                                                                </ProtectedRoute>
                                                                                                                                                                                                                          }
                                                                                                                                                                                                                                  />
                                                                                                                                                                                                                                          <Route
                                                                                                                                                                                                                                                    path="/admin/bookings"
                                                                                                                                                                                                                                                              element={
                                                                                                                                                                                                                                                                          <ProtectedRoute>
                                                                                                                                                                                                                                                                                        <AdminBookings />
                                                                                                                                                                                                                                                                                                    </ProtectedRoute>
                                                                                                                                                                                                                                                                                                              }
                                                                                                                                                                                                                                                                                                                      />
                                                                                                                                                                                                                                                                                                                            </Routes>
                                                                                                                                                                                                                                                                                                                                </ReadingListProvider>
                                                                                                                                                                                                                                                                                                                                  );
                                                                                                                                                                                                                                                                                                                                  }
                                                                                                                                                                                                                                                                                                                                  