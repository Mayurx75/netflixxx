import { useState } from 'react';

/**
 * Movie Card Component
 * Displays movie information in a card format
 */
const MovieCard = ({ movie, onClick }) => {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  const placeholderImage = 'https://via.placeholder.com/300x450/141414/FFFFFF?text=No+Poster';

  return (
    <div
      onClick={() => onClick(movie)}
      className="group relative cursor-pointer transform transition-all duration-300 hover:scale-105 hover:z-10"
    >
      <div className="relative overflow-hidden rounded-lg bg-netflix-dark shadow-lg">
        {/* Movie Poster */}
        <div className="relative aspect-[2/3] overflow-hidden">
          <img
            src={imageError || movie.Poster === 'N/A' ? placeholderImage : movie.Poster}
            alt={movie.Title}
            onError={handleImageError}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
          
          {/* Gradient Overlay on Hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>

        {/* Movie Info */}
        <div className="p-4 bg-netflix-dark">
          <h3 className="text-white font-bold text-lg mb-1 line-clamp-2 group-hover:text-netflix-red transition-colors duration-300">
            {movie.Title}
          </h3>
          <div className="flex items-center justify-between text-sm text-gray-400">
            <span>{movie.Year}</span>
            <span className="uppercase bg-netflix-red px-2 py-1 rounded text-xs text-white">
              {movie.Type}
            </span>
          </div>
        </div>

        {/* Hover Effect Border */}
        <div className="absolute inset-0 border-2 border-netflix-red opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg pointer-events-none"></div>
      </div>
    </div>
  );
};

export default MovieCard;
