# News Application with User Authentication

A full-stack web application built with Next.js that features user authentication, CRUD operations for users, and a news feed powered by NewsAPI.

## Features

- **User Authentication**: Login and signup pages with secure password hashing
- **User Management**: Complete CRUD operations for users via REST API
- **News Feed**: Displays top headlines from NewsAPI
- **Protected Routes**: Dashboard accessible only to authenticated users
- **Responsive Design**: Built with Tailwind CSS for mobile-friendly UI

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: Auth.js (NextAuth v5) with Credentials provider
- **Styling**: Tailwind CSS v4
- **Validation**: Zod
- **Password Hashing**: bcryptjs

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── [...nextauth]/route.ts    # Auth.js handler
│   │   │   └── signup/route.ts           # User signup endpoint
│   │   ├── news/route.ts                 # News API endpoint
│   │   └── users/
│   │       ├── route.ts                  # Get all users
│   │       └── [id]/route.ts             # Get, update, delete user
│   ├── dashboard/page.tsx                # Protected dashboard with news
│   ├── login/page.tsx                    # Login page
│   ├── signup/page.tsx                   # Signup page
│   ├── layout.tsx                        # Root layout
│   ├── page.tsx                          # Home page (redirects)
│   └── globals.css                       # Global styles
├── components/
│   ├── DashboardHeader.tsx               # Dashboard header with logout
│   ├── LoginForm.tsx                     # Login form component
│   ├── NewsList.tsx                      # News articles display
│   └── SignupForm.tsx                    # Signup form component
├── lib/
│   ├── auth.config.ts                    # Auth.js configuration
│   ├── auth.ts                           # Auth.js setup with Credentials provider
│   ├── prisma.ts                         # Prisma client singleton
│   └── utils.ts                          # Utility functions
└── services/
    └── user.service.ts                   # User database operations

prisma/
└── schema.prisma                         # Database schema

.env.example                              # Environment variables template
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and update the values:

```bash
cp .env.example .env
```

Required environment variables:
- `DATABASE_URL`: PostgreSQL connection string
- `AUTH_SECRET`: Secret key for Auth.js (generate with `npx auth-secret`)
- `AUTH_URL`: Application URL (http://localhost:3000 for development)
- `NEXT_PUBLIC_NEWS_API_KEY`: API key from [NewsAPI.org](https://newsapi.org)

### 3. Set Up Database

```bash
# Generate Prisma client
npm run db:generate

# Create and run migrations
npm run db:migrate

# Or push schema directly (for development)
npm run db:push
```

### 4. Generate Auth Secret

```bash
npx auth-secret
```

Copy the generated secret to your `.env` file as `AUTH_SECRET`.

### 5. Get NewsAPI Key

1. Visit [NewsAPI.org](https://newsapi.org)
2. Sign up for a free account
3. Copy your API key
4. Add it to `.env` as `NEXT_PUBLIC_NEWS_API_KEY`

### 6. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create a new user account
- `POST /api/auth/callback/credentials` - Login with credentials

### Users (Protected)
- `GET /api/users` - Get all users
- `GET /api/users/[id]` - Get user by ID
- `PUT /api/users/[id]` - Update user
- `DELETE /api/users/[id]` - Delete user

### News
- `GET /api/news` - Get top headlines

## Pages

- `/` - Home page (redirects to dashboard if logged in, login if not)
- `/login` - Login page
- `/signup` - Signup page
- `/dashboard` - Protected dashboard with news feed

## Development

### Format Code

```bash
npm run format
```

### Check Types

```bash
npm run type-check
```

### Lint Code

```bash
npm run lint
npm run lint:fix
```

### View Database

```bash
npm run db:studio
```

## Production Build

```bash
npm run build
npm start
```

## Notes

- Passwords are hashed using bcryptjs before storage
- Sessions use JWT strategy for stateless authentication
- News API calls are cached for 1 hour (3600 seconds)
- All protected routes require authentication
- User emails must be unique

## License

MIT
