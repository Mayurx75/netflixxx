# Netflixx - Movie Streaming Web Application

A modern Netflix-style movie web application built with React.js, featuring authentication, movie search, and a beautiful dark-themed UI.

## Features

- 🔐 **Authentication System**
  - Sign Up and Login pages
  - Form validation
  - Protected routes
  - localStorage-based session management

- 🎬 **Movie Search & Discovery**
  - Search movies using OMDB API
  - Default search: "Avengers"
  - Responsive movie grid layout
  - Pagination support

- 🎨 **Modern UI/UX**
  - Netflix-inspired dark theme
  - Smooth hover animations
  - Fully responsive design
  - Movie detail modal
  - Loading states and error handling

- 🎯 **Movie Cards**
  - High-resolution posters
  - Movie title, year, and type
  - Placeholder images for missing posters
  - Smooth hover effects

## Tech Stack

- **React 18** - UI library
- **React Router** - Routing
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **Vite** - Build tool

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure API Key**
   
   Open `src/services/api.js` and replace `'omdb api key'` with your actual OMDB API key:
   ```javascript
   const API_KEY = 'your-actual-api-key-here';
   ```
   
   Get your API key from: https://www.omdbapi.com/apikey.aspx'
   Live Link: https://deluxe-mousse-f95680.netlify.app/login

4. **Start Development Server**
   ```bash
   npm run dev
   ```

5. **Build for Production**
   ```bash
   npm run build
   ```

## Project Structure

```
src/
├── components/
│   ├── LoadingSpinner.jsx    # Loading animation component
│   ├── MovieCard.jsx          # Movie card display component
│   ├── MovieModal.jsx         # Movie detail modal
│   └── ProtectedRoute.jsx     # Route protection wrapper
├── pages/
│   ├── Home.jsx               # Main movie browsing page
│   ├── Login.jsx              # Login page
│   └── SignUp.jsx             # Sign up page
├── services/
│   └── api.js                 # OMDB API service
├── utils/
│   └── auth.js                # Authentication utilities
├── App.jsx                    # Main app component with routing
├── main.jsx                   # Entry point
└── index.css                  # Global styles
```

## Usage

1. **Sign Up**: Create a new account on the Sign Up page
2. **Login**: Sign in with your credentials
3. **Search**: Use the search bar to find movies
4. **Browse**: Click on any movie card to view details
5. **Logout**: Click the logout button to sign out

## API Configuration

The app uses the OMDB API for movie data:
- Base URL: `https://www.omdbapi.com/`
- Live Link: `https://deluxe-mousse-f95680.netlify.app/login`
- Search endpoint: `?apikey={KEY}&s={query}&page={page}`
- Details endpoint: `?apikey={KEY}&i={imdbID}&plot=full`

## Notes

- User credentials are stored in localStorage for demo purposes
- The app uses a default search query of "Avengers" on initial load
- Movie posters show a placeholder if "N/A" is returned from the API
- All routes except `/login` and `/signup` are protected

## License

MIT License
