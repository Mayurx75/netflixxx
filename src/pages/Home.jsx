import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchMovies, getMovieDetails } from '../services/api';
import { logout, getCurrentUser } from '../utils/auth';
import MovieCard from '../components/MovieCard';
import MovieModal from '../components/MovieModal';
import LoadingSpinner from '../components/LoadingSpinner';

/**
 * Home Page Component
 * Displays movie search and grid
 */
const Home = () => {
  const [movies, setMovies] = useState([]);
  const [searchQuery, setSearchQuery] = useState('Avengers');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoadingDetails, setIsLoadingDetails] = useState(false);
  const navigate = useNavigate();

  const user = getCurrentUser();

  // Fetch movies on component mount and when search query changes
  useEffect(() => {
    fetchMovies(searchQuery, currentPage);
  }, [currentPage]);

  const fetchMovies = async (query = 'Avengers', page = 1) => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await searchMovies(query, page);
      setMovies(data.Search || []);
      
      // Calculate total pages (OMDB returns ~10 results per page)
      const totalResults = parseInt(data.totalResults || 0);
      setTotalPages(Math.ceil(totalResults / 10));
    } catch (err) {
      setError(err.message || 'Failed to fetch movies');
      setMovies([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setCurrentPage(1);
      fetchMovies(searchQuery.trim(), 1);
    }
  };

  const handleMovieClick = async (movie) => {
    setIsLoadingDetails(true);
    setIsModalOpen(true);

    try {
      const details = await getMovieDetails(movie.imdbID);
      setSelectedMovie(details);
    } catch (err) {
      setError('Failed to load movie details');
      setIsModalOpen(false);
    } finally {
      setIsLoadingDetails(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-netflix-black">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-gradient-to-b from-black to-transparent backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <h1 className="text-2xl font-bold text-netflix-red">NETFLIXX</h1>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for movies..."
                className="w-full px-4 py-2 pl-10 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-netflix-red placeholder-gray-400"
              />
              <button
                type="submit"
                className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </button>
            </div>
          </form>

          {/* User Info & Logout */}
          <div className="flex items-center gap-4">
            <span className="text-gray-300 text-sm hidden md:block">
              {user?.email}
            </span>
            <button
              onClick={handleLogout}
              className="bg-netflix-red hover:bg-red-700 text-white px-4 py-2 rounded transition-colors duration-200"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Error Message */}
        {error && (
          <div className="mb-6 bg-red-900 bg-opacity-50 border border-red-500 rounded-lg p-4">
            <p className="text-red-300 font-semibold mb-2">{error}</p>
            {error.includes('API Key') && (
              <div className="mt-3 text-sm text-red-200">
                <p className="mb-2">To get your free API key:</p>
                <ol className="list-decimal list-inside space-y-1 ml-2">
                  <li>Visit <a href="https://www.omdbapi.com/apikey.aspx" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">https://www.omdbapi.com/apikey.aspx</a></li>
                  <li>Select "FREE! (1,000 daily limit)"</li>
                  <li>Enter your email address</li>
                  <li>Check your email for the API key</li>
                  <li>Open <code className="bg-black px-2 py-1 rounded">src/services/api.js</code> and replace the API_KEY value</li>
                </ol>
              </div>
            )}
          </div>
        )}

        {/* Loading Spinner */}
        {isLoading ? (
          <LoadingSpinner />
        ) : (
          <>
            {/* Movies Grid */}
            {movies.length > 0 ? (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
                  {movies.map((movie) => (
                    <MovieCard
                      key={movie.imdbID}
                      movie={movie}
                      onClick={handleMovieClick}
                    />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-8 flex items-center justify-center gap-2">
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      Previous
                    </button>
                    <span className="px-4 py-2 text-gray-300">
                      Page {currentPage} of {totalPages}
                    </span>
                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            ) : (
              !isLoading && (
                <div className="text-center py-20">
                  <p className="text-gray-400 text-xl">No movies found. Try a different search.</p>
                </div>
              )
            )}
          </>
        )}
      </main>

      {/* Movie Detail Modal */}
      {isModalOpen && (
        <MovieModal
          movie={selectedMovie}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedMovie(null);
          }}
        />
      )}

      {/* Loading Overlay for Movie Details */}
      {isLoadingDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80">
          <LoadingSpinner />
        </div>
      )}
    </div>
  );
};

export default Home;
