import axios from 'axios';

// OMDB API Configuration
const API_KEY = '2f6362c3';
const BASE_URL = 'https://www.omdbapi.com/';

// Create axios instance
const api = axios.create({
  baseURL: BASE_URL,
  params: {
    apikey: API_KEY,
  },
});

/**
 * Search movies by title
 * @param {string} searchQuery - Movie title to search
 * @param {number} page - Page number for pagination
 * @returns {Promise} Movie search results
 */
export const searchMovies = async (searchQuery = 'Avengers', page = 1) => {
  try {
    const response = await api.get('', {
      params: {
        s: searchQuery,
        page: page,
      },
    });

    if (response.data.Response === 'False') {
      // Check if it's an API key error
      if (response.data.Error && response.data.Error.toLowerCase().includes('invalid api key')) {
        throw new Error('Invalid API Key. Please update your API key in src/services/api.js');
      }
      throw new Error(response.data.Error || 'Movie not found');
    }

    return response.data;
  } catch (error) {
    // Handle 401 Unauthorized or API key issues
    if (error.response?.status === 401 || error.message?.includes('401')) {
      throw new Error('API Key Required: Please get a free API key from https://www.omdbapi.com/apikey.aspx and update it in src/services/api.js');
    }
    throw error;
  }
};

/**
 * Get movie details by IMDB ID
 * @param {string} imdbID - IMDB ID of the movie
 * @returns {Promise} Movie details
 */
export const getMovieDetails = async (imdbID) => {
  try {
    const response = await api.get('', {
      params: {
        i: imdbID,
        plot: 'full',
      },
    });

    if (response.data.Response === 'False') {
      if (response.data.Error && response.data.Error.toLowerCase().includes('invalid api key')) {
        throw new Error('Invalid API Key. Please update your API key in src/services/api.js');
      }
      throw new Error(response.data.Error || 'Movie details not found');
    }

    return response.data;
  } catch (error) {
    if (error.response?.status === 401 || error.message?.includes('401')) {
      throw new Error('API Key Required: Please get a free API key from https://www.omdbapi.com/apikey.aspx and update it in src/services/api.js');
    }
    throw error;
  }
};

export default api;
