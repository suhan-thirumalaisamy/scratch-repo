# Full Stack Application

A complete full-stack application with user authentication, CRUD operations, and news display.

## Features

- **User Authentication**: Sign up and login with username/password
- **User CRUD**: Create, read, update, and delete user accounts
- **Protected Routes**: Home page accessible only to authenticated users
- **News Feed**: Display latest news from NewsAPI
- **Responsive UI**: Clean and modern user interface

## Project Structure

```
.
├── backend/
│   ├── middleware/
│   │   └── auth.js          # JWT authentication middleware
│   ├── routes/
│   │   ├── auth.js          # Login and signup endpoints
│   │   └── users.js         # User CRUD endpoints
│   ├── db.js                # SQLite database setup
│   ├── server.js            # Express server entry point
│   ├── package.json         # Backend dependencies
│   └── .env                 # Environment variables
└── frontend/
    ├── public/
    │   └── index.html       # HTML entry point
    ├── src/
    │   ├── components/
    │   │   └── ProtectedRoute.js  # Route protection component
    │   ├── pages/
    │   │   ├── Login.js     # Login page
    │   │   ├── Signup.js    # Signup page
    │   │   └── Home.js      # Home page with news
    │   ├── services/
    │   │   └── newsService.js     # News API integration
    │   ├── App.js           # Main app component
    │   ├── App.css          # Styling
    │   ├── index.js         # React entry point
    │   └── package.json     # Frontend dependencies
```

## Backend Setup

### Prerequisites
- Node.js (v14 or higher)
- npm

### Installation

```bash
cd backend
npm install
```

### Environment Variables

Create a `.env` file in the backend directory:

```
PORT=5000
JWT_SECRET=your-secret-key-change-in-production
NEWS_API_KEY=demo
```

### Running the Backend

```bash
npm start
```

The server will run on `http://localhost:5000`

### API Endpoints

#### Authentication
- `POST /api/auth/signup` - Create a new user
  - Body: `{ username, email, password }`
- `POST /api/auth/login` - Login user
  - Body: `{ username, password }`
  - Returns: `{ token, userId, username }`

#### Users (Protected - requires JWT token)
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
  - Body: `{ username, email }`
- `DELETE /api/users/:id` - Delete user

## Frontend Setup

### Prerequisites
- Node.js (v14 or higher)
- npm

### Installation

```bash
cd frontend
npm install
```

### Running the Frontend

```bash
npm start
```

The app will open at `http://localhost:3000`

### Building for Production

```bash
npm run build
```

## User Flow

1. **Signup**: User creates an account with username, email, and password
2. **Login**: User logs in with username and password
3. **Home**: After login, user sees the home page with latest news
4. **Logout**: User can logout from the home page

## News Integration

The application fetches news from NewsAPI.org. The free tier includes:
- Top headlines from various countries
- Multiple news categories
- Rate limit: 100 requests per day

For production, get a free API key from [newsapi.org](https://newsapi.org)

## Database

The application uses SQLite for data persistence. The database file (`app.db`) is created automatically in the backend directory.

### Users Table Schema

```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

## Security Notes

- Passwords are hashed using bcryptjs
- JWT tokens expire after 24 hours
- Protected routes require valid JWT token
- Change `JWT_SECRET` in production

## Development

### Backend Development
```bash
cd backend
npm start
```

### Frontend Development
```bash
cd frontend
npm start
```

Both can run simultaneously on different ports (5000 for backend, 3000 for frontend).

## Testing the Application

1. Open `http://localhost:3000` in your browser
2. Click "Sign up" to create a new account
3. Fill in username, email, and password
4. Click "Sign Up" button
5. You'll be redirected to login page
6. Enter your credentials and click "Login"
7. You'll see the home page with news articles
8. Click "Logout" to return to login page

## Troubleshooting

### Backend won't start
- Ensure port 5000 is not in use
- Check that all dependencies are installed: `npm install`

### Frontend won't start
- Ensure port 3000 is not in use
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`

### API calls failing
- Ensure backend is running on `http://localhost:5000`
- Check browser console for CORS errors
- Verify JWT token is stored in localStorage

### News not loading
- Check internet connection
- NewsAPI free tier has rate limits (100 requests/day)
- Mock news data will display if API fails

## License

MIT
