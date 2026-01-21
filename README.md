# Add Informational Texts - Split Lease Internal Tool

Internal page for creating informational text records in the Split Lease Supabase database.

## Features

- Create informational text entries with content for different device breakpoints:
  - Desktop Expanded (Desktop+)
  - Desktop
  - iPad
  - Mobile
- Character counter for each text field
- Preview panel to view existing entries
- Info icon preview to test how informational popups will appear
- Option to clear form after submission
- Toast notifications for success/error feedback

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and fill in your Supabase credentials:
   ```bash
   cp .env.example .env
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## Environment Variables

- `VITE_SUPABASE_URL` - Your Supabase project URL
- `VITE_SUPABASE_ANON_KEY` - Your Supabase anonymous/public key

## Database Table

The page writes to the `informationaltexts` table with the following fields:

| Field | Type | Required |
|-------|------|----------|
| Information Tag-Title | text | Yes |
| Desktop copy | text | Yes |
| Desktop+ copy | text | No |
| iPad copy | text | No |
| Mobile copy | text | No |
| Link | boolean | No |
| show more available? | boolean | No |

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Supabase JS Client
- React Hot Toast

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
