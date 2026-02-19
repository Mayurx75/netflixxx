import { useEffect } from 'react';

/**
 * Movie Detail Modal Component
 * Displays detailed information about a movie
 */
const MovieModal = ({ movie, isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !movie) return null;

  const placeholderImage = 'https://via.placeholder.com/300x450/141414/FFFFFF?text=No+Poster';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative bg-netflix-dark rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-black bg-opacity-50 rounded-full hover:bg-opacity-75 transition-all duration-200 text-white text-xl font-bold"
        >
          ×
        </button>

        {/* Movie Content */}
        <div className="flex flex-col md:flex-row">
          {/* Poster */}
          <div className="md:w-1/3 flex-shrink-0">
            <img
              src={movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : placeholderImage}
              alt={movie.Title}
              className="w-full h-auto object-cover rounded-t-lg md:rounded-l-lg md:rounded-t-none"
            />
          </div>

          {/* Details */}
          <div className="p-6 md:p-8 flex-1">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              {movie.Title}
            </h2>

            <div className="flex flex-wrap gap-2 mb-4">
              <span className="bg-netflix-red px-3 py-1 rounded text-sm font-semibold">
                {movie.Type?.toUpperCase()}
              </span>
              <span className="bg-gray-700 px-3 py-1 rounded text-sm">
                {movie.Year}
              </span>
              {movie.Rated && (
                <span className="bg-gray-700 px-3 py-1 rounded text-sm">
                  {movie.Rated}
                </span>
              )}
              {movie.Runtime && (
                <span className="bg-gray-700 px-3 py-1 rounded text-sm">
                  {movie.Runtime}
                </span>
              )}
            </div>

            {movie.Genre && (
              <div className="mb-4">
                <p className="text-gray-400 text-sm mb-1">Genre</p>
                <p className="text-white">{movie.Genre}</p>
              </div>
            )}

            {movie.Director && (
              <div className="mb-4">
                <p className="text-gray-400 text-sm mb-1">Director</p>
                <p className="text-white">{movie.Director}</p>
              </div>
            )}

            {movie.Actors && (
              <div className="mb-4">
                <p className="text-gray-400 text-sm mb-1">Cast</p>
                <p className="text-white">{movie.Actors}</p>
              </div>
            )}

            {movie.Plot && (
              <div className="mb-4">
                <p className="text-gray-400 text-sm mb-1">Plot</p>
                <p className="text-white leading-relaxed">{movie.Plot}</p>
              </div>
            )}

            {movie.imdbRating && (
              <div className="mb-4">
                <p className="text-gray-400 text-sm mb-1">IMDB Rating</p>
                <p className="text-white text-2xl font-bold">
                  ⭐ {movie.imdbRating}
                  {movie.imdbVotes && (
                    <span className="text-sm text-gray-400 font-normal ml-2">
                      ({movie.imdbVotes} votes)
                    </span>
                  )}
                </p>
              </div>
            )}

            {movie.Awards && movie.Awards !== 'N/A' && (
              <div className="mb-4">
                <p className="text-gray-400 text-sm mb-1">Awards</p>
                <p className="text-white">{movie.Awards}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieModal;
