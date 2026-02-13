# 🚀 Quick Start Guide

Get your Gamified Energy Saver up and running in 5 minutes!

## Prerequisites Check

Make sure you have:
- ✅ Node.js installed (v16+)
- ✅ npm or yarn installed
- ✅ A terminal/command prompt

Check versions:
```powershell
node --version
npm --version
```

## Step 1: Backend Setup (2 minutes)

Open PowerShell in the project root:

```powershell
# Navigate to backend
cd backend

# Install dependencies
npm install

# Initialize database
npm run init-db

# Create test data (optional but recommended)
node testData.js

# Start the server
npm run dev
```

✅ Backend should now be running on `http://localhost:5000`

You should see:
```
✅ Server running on port 5000
🌐 Environment: development
📂 Database: ./database.sqlite
```

## Step 2: Frontend Setup (2 minutes)

Open a **NEW** PowerShell window (keep backend running):

```powershell
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

✅ Frontend should now be running on `http://localhost:3000`

You should see:
```
Compiled successfully!

You can now view gamified-energy-saver-frontend in the browser.

  Local:            http://localhost:3000
```

## Step 3: Open and Test (1 minute)

1. **Open browser:** http://localhost:3000

2. **Register a new family** OR **use test account:**
   - Email: `smiths@example.com`
   - Password: `password123`

3. **Log your first energy entry!**

## Verification Checklist

- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] Can access login page
- [ ] Can register new family
- [ ] Can login
- [ ] Dashboard loads
- [ ] Can log energy usage
- [ ] Score updates after logging

## Troubleshooting

### Port 5000 already in use
```powershell
# Change PORT in backend/.env file
PORT=5001
```

### Port 3000 already in use
```powershell
# Set different port in environment
$env:PORT=3001; npm start
```

### Database errors
```powershell
# Delete database and reinitialize
cd backend
del database.sqlite
npm run init-db
```

### Module not found errors
```powershell
# Clean install
rm -rf node_modules
rm package-lock.json
npm install
```

## What's Next?

After successful setup:

1. **Explore the Dashboard** - See all gamification features
2. **Log Daily Energy** - Build your streak! 🔥
3. **Check Leaderboard** - Compete with test families
4. **Complete Challenges** - Earn bonus points
5. **Watch Your Level Grow** - Unlock new titles

## Test Data Overview

If you ran `node testData.js`, you have:

### Test Families (all password: `password123`)
- smiths@example.com (450 pts, Level 7)
- johnsons@example.com (320 pts, Level 6)
- greens@example.com (580 pts, Level 8)
- browns@example.com (150 pts, Level 4)
- davis@example.com (720 pts, Level 9)

### Active Challenges
- Energy Saver Week (100 pts)
- Weekend Warrior (50 pts)
- Ultra Efficient (75 pts)

## Development Workflow

### Starting Development
```powershell
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm start
```

### Stopping Servers
- Press `Ctrl + C` in each terminal

## Production Build

### Backend
```powershell
cd backend
npm start
```

### Frontend
```powershell
cd frontend
npm run build
# Serve the build folder with a static server
```

## Need Help?

- 📖 Read [README.md](README.md) for complete documentation
- 📊 Check [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for API details
- ⚡ See [SCORING_ALGORITHM.md](SCORING_ALGORITHM.md) for scoring logic

## Summary

```
1. cd backend && npm install && npm run init-db && npm run dev
2. cd frontend && npm install && npm start
3. Open http://localhost:3000
4. Login with smiths@example.com / password123
5. Start tracking energy! 🌿
```

**Happy Energy Saving! 🌿💚**
