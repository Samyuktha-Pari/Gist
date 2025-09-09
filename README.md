# Gist Backend API

A Node.js Express backend for the Gist public profile aggregator application.

## 📋 Features

- RESTful API for profile search
- Modular architecture with routes, controllers, and services
- Mock data implementation for initial development
- CORS enabled for frontend integration
- Comprehensive error handling
- Health check endpoint

## 🚀 Quick Start

### Prerequisites

- Node.js 18.0.0 or higher
- npm or yarn package manager

### Installation

1. **Clone or create the project directory:**
   ```bash
   mkdir gist-backend
   cd gist-backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   Edit the `.env` file with your preferred settings.

4. **Start the development server:**
   ```bash
   npm run dev
   ```

   Or for production:
   ```bash
   npm start
   ```

5. **Verify the server is running:**
   Open your browser and visit `http://localhost:3001/health`

## 📡 API Endpoints

### Search Profiles
- **URL:** `/api/search`
- **Method:** `GET`
- **Query Parameters:**
  - `name` (required): The name to search for
- **Example:** `/api/search?name=Lance+Alonso`

### Health Check
- **URL:** `/health`
- **Method:** `GET`
- **Description:** Returns server status

## 📊 Response Format

The search endpoint returns a JSON array of profile objects:

```json
[
  {
    "id": "1",
    "name": "Lance Alonso (Social Media Influencer)",
    "confidenceScore": 95,
    "sources": [
      {
        "type": "Twitter",
        "url": "https://twitter.com/lancealonso",
        "snippet": "Digital creator and influencer..."
      }
    ]
  }
]
```

## 🏗️ Project Structure

```
gist-backend/
├── package.json
├── server.js                 # Main server file
├── src/
│   ├── routes/
│   │   └── search.js        # Search route definitions
│   ├── controllers/
│   │   └── searchController.js  # Search logic
│   ├── services/
│   │   └── profileService.js    # Profile data operations
│   └── config/
│       └── constants.js     # App constants and mock data
├── .env.example            # Environment variables template
├── .gitignore             # Git ignore rules
└── README.md              # This file
```

## 🔧 Development

### Available Scripts

- `npm start` - Start the production server
- `npm run dev` - Start the development server with auto-reload
- `npm test` - Run tests (placeholder for future implementation)

### Testing the API

You can test the API using curl, Postman, or any HTTP client:

```bash
# Health check
curl http://localhost:3001/health

# Search profiles
curl "http://localhost:3001/api/search?name=Lance%20Alonso"
```

## 🔮 Future Implementation

Currently, the API returns mock data. Future versions will include:

1. **Real Web Scraping:**
   - Twitter profile search
   - LinkedIn profile search
   - GitHub profile search
   - Instagram profile search
   - And more platforms

2. **Advanced Features:**
   - Profile deduplication
   - Confidence score calculation
   - Rate limiting and caching
   - Database storage
   - Authentication

3. **Performance Optimizations:**
   - Concurrent scraping
   - Result caching
   - Database indexing

## 🛠️ Dependencies

### Production Dependencies
- `express` - Web framework
- `cors` - Cross-origin resource sharing
- `dotenv` - Environment variable management
- `cheerio` - Server-side HTML parsing (for future scraping)
- `puppeteer` - Headless browser automation (for future scraping)

### Development Dependencies
- `nodemon` - Development server with auto-reload

## 📝 Environment Variables

Copy `.env.example` to `.env` and configure:

- `PORT` - Server port (default: 3001)
- `NODE_ENV` - Environment (development/production)
- `FRONTEND_URL` - Frontend URL for CORS (default: http://localhost:3000)

## 🤝 Contributing

This is the initial version focusing on the basic API structure. Future contributions will implement the actual scraping functionality.

## 📄 License

MIT License