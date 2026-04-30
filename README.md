# News Application with User Authentication

A full-stack Next.js application featuring user authentication (login/signup), CRUD operations for users, and a news feed that fetches articles from a third-party API.

## Features

- **User Authentication**: Login and signup pages with form validation
- **User Management**: Complete CRUD operations for users
- **News Feed**: Home page displaying news articles fetched from NewsAPI
- **Responsive Design**: Built with Tailwind CSS for a modern UI
- **Database**: PostgreSQL with Prisma ORM
- **Type Safety**: Full TypeScript support

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Styling**: Tailwind CSS v4
- **Validation**: Zod
- **Package Manager**: npm

## Project Structure

```
src/
├── app/
│   ├── (auth)/              # Auth route group
│   │   ├── login/           # Login page
│   │   └── signup/          # Signup page
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/       # Login API endpoint
│   │   │   └── signup/      # Signup API endpoint
│   │   └── news/            # News API endpoint
│   ├── home/                # Home page with news feed
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Root page (redirects to login/home)
│   └── globals.css          # Global styles
├── lib/
│   ├── prisma.ts            # Prisma client singleton
│   └── utils.ts             # Utility functions
├── services/
│   └── user.service.ts      # User CRUD operations
└── generated/
    └── prisma/              # Generated Prisma client
prisma/
├── schema.prisma            # Database schema
└── migrations/              # Database migrations
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL database

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   Update `.env` with your database URL and API keys

4. Generate Prisma client:
   ```bash
   npm run db:generate
   ```

5. Run database migrations:
   ```bash
   npm run db:push
   ```

### Development

Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run format` - Format code with Prettier
- `npm run db:generate` - Generate Prisma client
- `npm run db:migrate` - Run database migrations
- `npm run db:push` - Push schema to database
- `npm run db:studio` - Open Prisma Studio

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login with username and password
- `POST /api/auth/signup` - Create a new user account

### News
- `GET /api/news` - Fetch news articles (uses NewsAPI.org)

## Database Schema

### User Model
- `id` - Unique identifier (CUID)
- `username` - Unique username
- `email` - Optional unique email
- `password` - User password (stored as plain text for demo - use bcrypt in production)
- `name` - Optional display name
- `image` - Optional profile image URL
- `role` - User role (default: "user")
- `createdAt` - Account creation timestamp
- `updatedAt` - Last update timestamp

## Authentication Flow

1. User visits the application
2. If not logged in, redirected to `/login`
3. User can either login with existing credentials or signup for a new account
4. On successful authentication, a token is stored in localStorage
5. User is redirected to `/home` where they can view the news feed
6. User can logout to return to the login page

## News Feed

The home page displays a grid of news articles fetched from NewsAPI.org. Each article card shows:
- Article image
- Source name
- Title
- Description
- Publication date
- Link to read the full article

If the API is unavailable, mock news data is displayed.

## Security Notes

⚠️ **This is a demo application. For production use:**
- Hash passwords using bcrypt or similar
- Use JWT tokens instead of base64 encoding
- Implement proper session management
- Add CSRF protection
- Use HTTPS
- Implement rate limiting
- Add input validation and sanitization

## Environment Variables

```env
DATABASE_URL=postgresql://user:password@localhost:5432/dbname?schema=public
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEWS_API_KEY=your_news_api_key_here
```

Get a free NewsAPI key at [https://newsapi.org](https://newsapi.org)

## License

MIT
