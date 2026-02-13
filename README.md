# 🌿 Gamified Real-Time Energy Saver for Homes

A behavior-change based energy-saving platform that helps families track their electricity usage, compete with others, and earn rewards for sustainable habits.

## 🎯 Project Overview

This is a **full-stack web application** focused on psychology-driven energy-saving behavior change, NOT an IoT or device-control system. Families manually log their daily electricity usage and receive:

- ⚡ Live Energy Score
- 🔥 Energy-saving streaks
- 🎯 Daily/Weekly Challenges
- 👨‍👩‍👧‍👦 Family vs Family competitions
- 📊 Gamified dashboards with charts

## 🛠 Tech Stack

**Frontend:**
- React 18 with TypeScript
- Create React App (CRA)
- Recharts (for data visualization)
- React Router (navigation)
- Axios (API calls)

**Backend:**
- Node.js + Express
- SQLite3 (database)
- JWT (authentication)
- bcrypt (password hashing)
- REST API architecture

## 📁 Project Structure

```
Gamified/
├── backend/
│   ├── config/
│   │   ├── database.js          # Database connection
│   │   └── initDatabase.js       # Schema initialization
│   ├── controllers/              # Request handlers
│   ├── middleware/               # Auth & error handling
│   ├── models/                   # Database models
│   ├── routes/                   # API routes
│   ├── services/                 # Business logic
│   ├── server.js                 # Main entry point
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/           # Reusable UI components
    │   ├── pages/                # Page components
    │   ├── context/              # React context (Auth)
    │   ├── services/             # API service layer
    │   ├── types/                # TypeScript interfaces
    │   ├── App.tsx               # Main app component
    │   └── main.tsx              # Entry point
    ├── index.html
    ├── vite.config.ts
    └── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```powershell
   cd backend
   ```

2. **Install dependencies:**
   ```powershell
   npm install
   ```

3. **Create environment file:**
   Copy `.env.example` to `.env`:
   ```powershell
   copy .env.example .env
   ```

4. **Initialize the database:**
   ```powershell
   npm run init-db
   ```

5. **Start the backend server:**
   ```powershell
   npm run dev
   ```

   The backend will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```powershell
   cd frontend
   ```

2. **Install dependencies:**
   ```powershell
   npm install
   ```

3. **Start the development server:**
   ```powershell
   npm start
   ```

   The frontend will run on `http://localhost:3000`

## 📊 Database Schema

### Tables

1. **families** - User accounts
2. **energy_logs** - Daily energy usage records
3. **challenges** - Energy-saving challenges
4. **streaks** - Consecutive saving days tracking
5. **competitions** - Family competitions
6. **competition_entries** - Competition participation
7. **achievements** - Earned badges
8. **challenge_completions** - Completed challenges

See `backend/config/initDatabase.js` for complete schema.

## ⚡ Energy Scoring Algorithm

### Scoring Rules:

1. **Daily usage < previous day** → +10 points
2. **Usage reduced by >10%** → +20 bonus points (total 30)
3. **Usage increased** → -5 points
4. **7-day streak** → +50 bonus points (every 7 days)
5. **Challenge completion** → Reward points from challenge

### Level System:

| Level | Points Required | Title |
|-------|----------------|-------|
| 1 | 0 | Beginner |
| 2 | 30 | Learner |
| 3 | 80 | Eco-Aware |
| 4 | 150 | Energy Saver |
| 5 | 250 | Green Hero |
| 6 | 350 | Eco Warrior |
| 7 | 450 | Planet Protector |
| 8 | 600 | Sustainability Expert |
| 9 | 800 | Climate Champion |
| 10 | 1000 | Earth Guardian |

### Streak System:

- Consecutive days of energy savings
- Breaks if usage increases by >5%
- Bonus rewards at 7, 14, 21, 30+ days

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new family
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get profile (protected)

### Energy Logging
- `POST /api/energy/log` - Log daily energy usage
- `GET /api/energy/history` - Get energy history
- `GET /api/energy/weekly-stats` - Get weekly statistics
- `GET /api/energy/date-range` - Get logs by date range

### Dashboard
- `GET /api/dashboard/summary` - Get complete dashboard data
- `GET /api/dashboard/leaderboard` - Get top families
- `GET /api/dashboard/streak` - Get streak info
- `GET /api/dashboard/achievements` - Get achievements

### Challenges
- `GET /api/challenges/active` - Get active challenges
- `GET /api/challenges/all` - Get all challenges
- `POST /api/challenges/create` - Create challenge

### Competitions
- `POST /api/competitions/create` - Create competition
- `GET /api/competitions/active` - Get active competitions
- `POST /api/competitions/join` - Join competition
- `GET /api/competitions/:id/leaderboard` - Get competition leaderboard

## 🎮 Key Features

### 1. **Dashboard**
- Real-time energy score display
- Level progression with visual progress bars
- Current streak tracker with fire emojis
- Weekly energy usage chart
- Quick energy logging form

### 2. **Leaderboard**
- Top 10 families ranking
- Medal system (🥇 🥈 🥉)
- Score and level display
- Real-time updates

### 3. **Challenges**
- Time-limited energy-saving goals
- Reward points for completion
- Auto-detection when logging energy
- Days remaining countdown

### 4. **Achievements/Badges**
- Automatic unlocking based on behavior
- Streak milestones
- Challenge completions
- Visual badge collection

### 5. **Gamification Elements**
- Progress bars for level advancement
- Motivational messages
- Celebration animations
- Streak fire emojis (🔥🔥🔥)
- Color-coded scoring feedback

## 🎨 UI/UX Features

- **Green eco-themed design** with sustainability colors
- **Responsive layout** for mobile and desktop
- **Smooth animations** for user feedback
- **Card-based layout** for organized information
- **Real-time updates** after logging energy
- **Visual charts** using Recharts library

## 🧪 Testing the Application

### Sample Test Data

Run the test data script to populate sample families and challenges:

```powershell
cd backend
node testData.js
```

This creates:
- 5 sample families with varying scores
- 3 active challenges
- Sample energy logs and achievements

### Test Accounts

After running test data:
- Email: `smiths@example.com` / Password: `password123`
- Email: `johnsons@example.com` / Password: `password123`

## 🔒 Security

- Passwords hashed with bcrypt (10 salt rounds)
- JWT tokens for authentication
- Protected API routes with middleware
- Token expiration (7 days default)
- SQL injection prevention with parameterized queries

## 🌐 Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRES_IN=7d
DB_PATH=./database.sqlite
CORS_ORIGIN=http://localhost:3000
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## 📱 Future Enhancements

- Mobile app version
- Push notifications for challenges
- Social sharing of achievements
- Monthly energy reports
- Team/neighborhood competitions
- Energy-saving tips based on usage patterns
- Integration with smart meter APIs (optional)
- Admin dashboard for challenge management

## 🐛 Troubleshooting

### Backend won't start
- Check if port 5000 is available
- Verify database initialization ran successfully
- Check .env file exists with proper values

### Frontend can't connect to backend
- Ensure backend is running on port 5000
- Check CORS settings in backend
- Verify API URL in .env file

### Database errors
- Delete database.sqlite and re-run `npm run init-db`
- Check file permissions

## 📄 License

MIT License - Feel free to use for educational purposes

## 👨‍💻 Development

Built with ❤️ for a sustainable future

---

**Remember:** This is a behavior-change platform. The goal is to encourage energy-conscious habits through gamification, not to control devices or require hardware integration.
