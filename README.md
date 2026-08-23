# Jira Clone

A lightweight Jira-inspired project management application built with Next.js.
The app provides authentication, workspace-based access, workspace management, and a foundation for organizing team tasks.

## Features

- User sign-up, sign-in, and session-based authentication
- Create and switch between workspaces
- Workspace member access control
- Edit workspace name and icon
- Delete a workspace and its members
- Responsive dashboard and navigation
- Appwrite-backed database, storage, and authentication

## Tech Stack

- Next.js 16
- React 19 and TypeScript
- Hono API routes
- Appwrite
- TanStack React Query
- Tailwind CSS

## Getting Started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

Create a `.env.local` file and configure the Appwrite project:

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APPWRITE_ENDPOINT=
NEXT_PUBLIC_APPWRITE_PROJECT=
NEXT_PUBLIC_APPWRITE_DATABASE_ID=
NEXT_PUBLIC_APPWRITE_WORKSPACES_ID=
NEXT_PUBLIC_APPWRITE_MEMBERS_ID=
NEXT_PUBLIC_APPWRITE_IMAGES_BUCKET=
```

The Appwrite database must contain workspace and member tables, along with a storage bucket for workspace images.
