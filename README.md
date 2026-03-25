# Personal Data Value Explorer

A modern, full-stack web application built for **Hushh Challenge 05** that helps users understand the monetary value of their personal data and the importance of consent.

## Features

### Core Functionality

- **User Authentication**: Secure email/password authentication powered by Supabase Auth
- **Data Categories**: Visual representation of 10 different personal data types with beautiful glassmorphic cards
- **Real-time Value Calculator**: Live calculation of data worth with animated counters
- **Consent Management**: Toggle switches for each data category to control consent
- **Volume Control**: Adjust data volume (Low/Medium/High) with multiplier effects
- **Insights Page**: Educational content explaining data value and consent importance
- **Profile & History**: Track your data value over time with historical records

### User Experience

- **Futuristic Design**: Glassmorphism with glowing orbs and smooth gradients
- **Dark/Light Mode**: Theme toggle with persistent preferences
- **Fully Responsive**: Beautiful on desktop, tablet, and mobile devices
- **Smooth Animations**: Floating orbs, value counters, and hover effects
- **Intuitive Navigation**: Sidebar on desktop, bottom nav on mobile

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS with custom animations
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Icons**: Lucide React
- **Deployment**: Ready for production build

## Database Schema

### Tables

1. **profiles** - User profile information
2. **data_categories** - Predefined personal data types with base values
3. **user_data_selections** - User's enabled categories, volume, and consent settings
4. **value_history** - Historical tracking of data value over time

### Predefined Data Categories

1. Location Data - $8.50/month
2. Contact Information - $5.25/month
3. Browsing History - $12.75/month
4. Purchase History - $15.50/month
5. Health & Fitness - $18.00/month
6. Social Media Data - $10.25/month
7. Device Information - $6.75/month
8. Preferences & Interests - $7.50/month
9. Demographics - $9.00/month
10. Financial Data - $20.00/month

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Environment variables are already configured in `.env`:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Build for production:
   ```bash
   npm run build
   ```

## How to Use

### First Time User

1. **Landing Page**: View the welcome screen with floating orb previews
2. **Sign Up**: Create an account with email and password
3. **Dashboard**: Enable data categories you want to track
4. **Adjust Volume**: Set how much data you have (Low/Medium/High)
5. **Give Consent**: Toggle consent to unlock monetary value
6. **Watch Value Update**: See real-time calculation of your data worth

### Returning User

1. **Sign In**: Log in with your credentials
2. **Dashboard**: View and update your data categories
3. **Insights**: Learn about data value and consent
4. **Profile**: Check your historical data value

## Key Concepts

### Data Value Calculation

Value = Base Value × Volume Multiplier × Consent

- **Base Value**: Fixed monthly value for each data category
- **Volume Multiplier**: Low (0.5x), Medium (1x), High (1.5x)
- **Consent**: Must be enabled to unlock value (0 if no consent)

### Why Consent Matters

- **Protection**: Your consent controls who accesses your data
- **Transparency**: Know exactly what data is shared and with whom
- **Control**: Revoke access anytime
- **Value**: Only consented data generates monetary value

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── DataCategoryCard.tsx
│   ├── ValueCalculator.tsx
│   └── Layout.tsx
├── contexts/           # React contexts
│   ├── AuthContext.tsx
│   └── ThemeContext.tsx
├── pages/             # Main application pages
│   ├── Landing.tsx
│   ├── Login.tsx
│   ├── Signup.tsx
│   ├── Dashboard.tsx
│   ├── Insights.tsx
│   └── Profile.tsx
├── lib/               # Utilities and configurations
│   └── supabase.ts
├── types/             # TypeScript type definitions
│   └── database.ts
├── App.tsx            # Main application component
├── main.tsx          # Application entry point
└── index.css         # Global styles and animations
```

## Security Features

- Row Level Security (RLS) enabled on all tables
- Users can only access their own data
- Secure password authentication
- Environment variables for sensitive data
- HTTPS-only connections

## Design Philosophy

The application embodies three core principles:

1. **Value Transparency**: Make data value tangible and understandable
2. **User Empowerment**: Give users control through consent management
3. **Beautiful Privacy**: Make data privacy feel valuable, not scary

## Future Enhancements

- Data export functionality
- Integration with real data marketplaces
- Advanced analytics and trends
- Multi-language support
- Social sharing features

## Credits

Built for **Hushh Challenge 05**: Personal Data Value Explorer

## License

This project is built as part of the Hushh Challenge.
