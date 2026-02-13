# API Documentation

Base URL: `http://localhost:5000/api`

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## 🔐 Auth Endpoints

### Register Family
```http
POST /api/auth/register
```

**Body:**
```json
{
  "family_name": "The Smith Family",
  "email": "smiths@example.com",
  "password": "password123",
  "members": 4
}
```

**Response (201):**
```json
{
  "message": "Family registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "family": {
    "id": 1,
    "family_name": "The Smith Family",
    "email": "smiths@example.com",
    "members": 4
  }
}
```

---

### Login
```http
POST /api/auth/login
```

**Body:**
```json
{
  "email": "smiths@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "family": {
    "id": 1,
    "family_name": "The Smith Family",
    "email": "smiths@example.com",
    "members": 4,
    "total_score": 450,
    "level": 7
  }
}
```

---

### Get Profile
```http
GET /api/auth/profile
```

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "family": {
    "id": 1,
    "family_name": "The Smith Family",
    "email": "smiths@example.com",
    "members": 4,
    "total_score": 450,
    "level": 7,
    "created_at": "2026-02-01T10:00:00.000Z"
  }
}
```

---

## ⚡ Energy Endpoints

### Log Energy Usage
```http
POST /api/energy/log
```

**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "date": "2026-02-13",
  "units_consumed": 15.5
}
```

**Response (201):**
```json
{
  "message": "Energy logged successfully",
  "log": {
    "id": 1,
    "family_id": 1,
    "date": "2026-02-13",
    "units_consumed": 15.5,
    "calculated_score": 10,
    "percentage_change": "-5.50"
  },
  "scoring": {
    "score": 10,
    "percentageChange": "-5.50",
    "streakBonus": 0,
    "achievements": [],
    "totalRewards": 0
  },
  "motivationalMessage": "👏 Great job! Keep up the good work!"
}
```

---

### Get Energy History
```http
GET /api/energy/history?limit=30
```

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `limit` (optional): Number of records to return (default: 30)

**Response (200):**
```json
{
  "count": 7,
  "history": [
    {
      "id": 7,
      "family_id": 1,
      "date": "2026-02-12",
      "units_consumed": 11.5,
      "calculated_score": 30,
      "percentage_change": -10.16,
      "created_at": "2026-02-12T08:30:00.000Z"
    }
  ]
}
```

---

### Get Weekly Statistics
```http
GET /api/energy/weekly-stats
```

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "stats": {
    "entries": 7,
    "total_units": 102.3,
    "avg_units": 14.61,
    "total_score": 120
  }
}
```

---

### Get Logs by Date Range
```http
GET /api/energy/date-range?start_date=2026-02-01&end_date=2026-02-14
```

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `start_date` (required): Start date (YYYY-MM-DD)
- `end_date` (required): End date (YYYY-MM-DD)

---

## 📊 Dashboard Endpoints

### Get Dashboard Summary
```http
GET /api/dashboard/summary
```

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "family": {
    "id": 1,
    "family_name": "The Smith Family",
    "total_score": 450,
    "level": 7,
    "members": 4,
    "leaderboard_position": 2
  },
  "streak": {
    "current_streak": 7,
    "longest_streak": 15,
    "last_entry_date": "2026-02-12"
  },
  "recentAchievements": [...],
  "weeklyStats": {...},
  "recentLogs": [...]
}
```

---

### Get Leaderboard
```http
GET /api/dashboard/leaderboard?limit=10
```

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `limit` (optional): Number of families to return (default: 10)

**Response (200):**
```json
{
  "leaderboard": [
    {
      "rank": 1,
      "id": 5,
      "family_name": "Davis Home",
      "total_score": 720,
      "level": 9,
      "members": 6
    }
  ]
}
```

---

### Get Streak
```http
GET /api/dashboard/streak
```

**Headers:** `Authorization: Bearer <token>`

---

### Get Achievements
```http
GET /api/dashboard/achievements
```

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "count": 3,
  "achievements": [
    {
      "id": 1,
      "family_id": 1,
      "badge_name": "7-Day Streak",
      "badge_description": "Maintained energy savings for 7 consecutive days!",
      "earned_at": "2026-02-12T10:00:00.000Z"
    }
  ]
}
```

---

## 🎯 Challenge Endpoints

### Get Active Challenges
```http
GET /api/challenges/active
```

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "count": 2,
  "challenges": [
    {
      "id": 1,
      "title": "Energy Saver Week",
      "description": "Keep your daily usage under 15 kWh",
      "target_units": 15,
      "reward_points": 100,
      "start_date": "2026-02-10",
      "end_date": "2026-02-28",
      "is_active": 1
    }
  ]
}
```

---

### Create Challenge
```http
POST /api/challenges/create
```

**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "title": "Weekend Warrior",
  "description": "Reduce weekend energy by 20%",
  "target_units": 12,
  "reward_points": 50,
  "start_date": "2026-02-15",
  "end_date": "2026-02-28"
}
```

---

## 🏆 Competition Endpoints

### Create Competition
```http
POST /api/competitions/create
```

**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "competition_name": "February Energy Challenge",
  "description": "Who can save the most energy this month?",
  "start_date": "2026-02-01",
  "end_date": "2026-02-28"
}
```

---

### Get Active Competitions
```http
GET /api/competitions/active
```

**Headers:** `Authorization: Bearer <token>`

---

### Join Competition
```http
POST /api/competitions/join
```

**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "competition_id": 1
}
```

---

### Get Competition Leaderboard
```http
GET /api/competitions/:competition_id/leaderboard
```

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "competition_id": 1,
  "count": 5,
  "leaderboard": [
    {
      "rank": 1,
      "family_id": 3,
      "family_name": "Green Family",
      "total_score": 450,
      "members": 5
    }
  ]
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "error": "Validation error message"
}
```

### 401 Unauthorized
```json
{
  "error": "No token provided. Authorization denied."
}
```

### 404 Not Found
```json
{
  "error": "Resource not found"
}
```

### 409 Conflict
```json
{
  "error": "Email already registered"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal server error"
}
```
