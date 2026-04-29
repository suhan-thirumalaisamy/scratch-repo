# Todo Application

A modern todo application built with Next.js, TypeScript, Prisma, and PostgreSQL. Features include task status tracking, completion time tracking, and expected completion dates.

## Features

- ✅ Create, read, update, and delete todos
- 📊 Track todo status (Pending, In Progress, Completed)
- ⏰ Set and track expected completion times
- ✓ Automatic completion time recording
- 📈 Dashboard with statistics
- 🎨 Modern UI with Tailwind CSS
- 🔒 Type-safe with TypeScript and Zod validation
- 💾 PostgreSQL database with Prisma ORM

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Styling**: Tailwind CSS
- **Validation**: Zod
- **Package Manager**: npm

## Prerequisites

- Node.js 18+ and npm
- PostgreSQL database

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Database

Create a `.env` file in the root directory with your PostgreSQL connection string:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/todo_db"
```

### 3. Run Database Migrations

```bash
npx prisma migrate dev --name init
```

This will create the database schema and generate the Prisma client.

### 4. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── todos/
│   │       ├── route.ts          # GET (list) and POST (create) todos
│   │       └── [id]/
│   │           └── route.ts      # GET, PUT (update), DELETE individual todos
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Main page
│   └── globals.css               # Global styles
├── components/
│   ├── TodoForm.tsx              # Form to create new todos
│   ├── TodoItem.tsx              # Individual todo item display
│   └── TodoList.tsx              # List of todos with filtering
└── lib/
    ├── prisma.ts                 # Prisma client singleton
    └── validation.ts             # Zod validation schemas

prisma/
└── schema.prisma                 # Database schema definition
```

## API Endpoints

### GET /api/todos
Fetch all todos

**Response:**
```json
[
  {
    "id": "cuid",
    "title": "Task title",
    "description": "Task description",
    "status": "PENDING",
    "expectedCompletionTime": "2024-05-01T10:00:00Z",
    "completionTime": null,
    "createdAt": "2024-04-29T09:00:00Z",
    "updatedAt": "2024-04-29T09:00:00Z"
  }
]
```

### POST /api/todos
Create a new todo

**Request Body:**
```json
{
  "title": "Task title",
  "description": "Optional description",
  "expectedCompletionTime": "2024-05-01T10:00:00Z"
}
```

### GET /api/todos/[id]
Fetch a specific todo

### PUT /api/todos/[id]
Update a todo

**Request Body:**
```json
{
  "title": "Updated title",
  "status": "IN_PROGRESS",
  "completionTime": "2024-04-29T10:30:00Z"
}
```

### DELETE /api/todos/[id]
Delete a todo

## Database Schema

### Todo Model

| Field | Type | Description |
|-------|------|-------------|
| id | String (CUID) | Unique identifier |
| title | String | Todo title (required) |
| description | String? | Optional description |
| status | Enum | PENDING, IN_PROGRESS, or COMPLETED |
| expectedCompletionTime | DateTime? | Expected completion date/time |
| completionTime | DateTime? | Actual completion date/time |
| createdAt | DateTime | Creation timestamp |
| updatedAt | DateTime | Last update timestamp |

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Environment Variables

- `DATABASE_URL` - PostgreSQL connection string (required)

## Notes

- The application uses Prisma's singleton pattern for the database client to prevent connection pool exhaustion in development
- Status changes to "COMPLETED" automatically record the completion time
- All timestamps are stored in UTC
- The application uses Next.js App Router with server components for API routes

## License

ISC
