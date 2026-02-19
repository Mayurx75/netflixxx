# How to Get Your OMDB API Key

## Quick Setup Guide

To fetch movies from the OMDB API, you need a free API key. Follow these steps:

### Step 1: Get Your Free API Key

1. Visit: **https://www.omdbapi.com/apikey.aspx**
2. Select: **"FREE! (1,000 daily limit)"**
3. Enter your email address
4. Check your email inbox (may take a few minutes)
5. Copy the API key from the email

### Step 2: Update Your API Key

1. Open the file: `src/services/api.js`
2. Find line 4: `const API_KEY = 'omdb api key';`
3. Replace `'omdb api key'` with your actual API key:
   ```javascript
   const API_KEY = 'your-actual-api-key-here';
   ```
4. Save the file
5. The app will automatically reload and start fetching movies!

### Example

```javascript
// Before
const API_KEY = 'omdb api key';

// After (replace with your actual key)
const API_KEY = 'abc123def456';
```

### Testing

Once you've added your API key:
1. Refresh the browser
2. The app will automatically search for "Avengers" movies
3. You can search for any movie using the search bar

### API Limits

- **Free tier**: 1,000 requests per day
- This is more than enough for testing and personal use

### Troubleshooting

- **401 Unauthorized Error**: Your API key is invalid or not set
- **No movies found**: Try a different search term
- **Email not received**: Check spam folder, or wait up to an hour (especially for Yahoo/Microsoft accounts)

---

**Need help?** The API key is required for the OMDB API to work. Without it, you'll see a 401 error.
