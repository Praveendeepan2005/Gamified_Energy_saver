# ⚡ Energy Scoring Algorithm Explained

## Overview

The scoring system is the heart of the gamification engine. It calculates points based on energy consumption patterns and rewards positive behavior changes.

## Core Scoring Rules

### 1. Basic Comparison Score

```
IF today's usage < yesterday's usage:
    Base Score = +10 points
ELSE:
    Base Score = -5 points
```

**Example:**
- Yesterday: 20 kWh
- Today: 18 kWh
- Result: +10 points ✅

### 2. Percentage-Based Bonus

```
IF usage reduced by more than 10%:
    Bonus = +20 points
    Total = 30 points (10 + 20)
```

**Calculation:**
```
percentage_change = ((today - yesterday) / yesterday) × 100

IF percentage_change <= -10:
    Add 20 bonus points
```

**Example:**
- Yesterday: 20 kWh
- Today: 17 kWh
- Change: -15%
- Score: +10 (base) + 20 (bonus) = **30 points** 🎉

### 3. Increased Usage Penalty

```
IF usage increased:
    Score = -5 points
```

This gentle penalty encourages consistency without being too harsh.

### 4. Streak Bonuses

```
IF current_streak == 7 days:
    Bonus = +50 points
    Award "7-Day Streak" achievement

IF current_streak == 14 days:
    Bonus = +50 points
    Award "14-Day Streak" achievement

Pattern continues: 21, 28, 35 days...
```

**Streak Logic:**
- Consecutive days of energy savings
- Breaks if usage increases by >5%
- Tracks both current and longest streak

### 5. Challenge Completion Rewards

```
FOR each active challenge:
    IF today's usage <= challenge.target_units:
        IF not already completed:
            Score += challenge.reward_points
            Award challenge achievement
```

**Example Challenge:**
- "Energy Saver Week"
- Target: ≤ 15 kWh
- Reward: 100 points
- If you log 14 kWh → +100 points instantly!

## Implementation Flow

### Step-by-Step Process

```javascript
// 1. Get previous day's log
previousLog = getPreviousLog(familyId, currentDate)

// 2. Calculate percentage change
if (previousLog exists) {
    percentageChange = ((currentUnits - previousUnits) / previousUnits) × 100
}

// 3. Apply base scoring
if (currentUnits < previousUnits) {
    score += 10
    
    if (percentageChange <= -10) {
        score += 20  // Big savings bonus!
    }
    
    updateStreak(familyId, true)  // Continue streak
} else {
    score -= 5
    
    if (percentageChange > 5) {
        resetStreak(familyId)  // Break streak
    }
}

// 4. Check for streak milestones
if (currentStreak >= 7 AND currentStreak % 7 == 0) {
    score += 50
    awardAchievement("X-Day Streak")
}

// 5. Check challenge completions
for each activeChallenge {
    if (currentUnits <= challengeTarget AND notYetCompleted) {
        score += challengeRewardPoints
        awardAchievement(challengeName)
    }
}

// 6. Update family total score
familyTotalScore += score

// 7. Check for level up
updateLevel(familyId)
```

## Level System

Levels are based on **cumulative total score**:

| Total Score | Level | Title |
|------------|-------|-------|
| 0 - 29 | 1 | Beginner |
| 30 - 79 | 2 | Learner |
| 80 - 149 | 3 | Eco-Aware |
| 150 - 249 | 4 | Energy Saver |
| 250 - 349 | 5 | Green Hero |
| 350 - 449 | 6 | Eco Warrior |
| 450 - 599 | 7 | Planet Protector |
| 600 - 799 | 8 | Sustainability Expert |
| 800 - 999 | 9 | Climate Champion |
| 1000+ | 10 | Earth Guardian |

### Level Benefits:
- Visual progression
- Status recognition
- Leaderboard prominence
- Sense of achievement

## Real-World Scenarios

### Scenario 1: First Day
```
No previous data
→ Base score: +5 points (welcome bonus)
→ Streak: 1 day
```

### Scenario 2: Gradual Improvement
```
Day 1: 20 kWh → +5 points (first day)
Day 2: 19 kWh → +10 points (saved 5%)
Day 3: 18 kWh → +10 points (saved 5.2%)
Day 4: 17 kWh → +10 points (saved 5.5%)
Day 5: 15 kWh → +30 points (saved 11.7% - BONUS!)
```

### Scenario 3: Streak Achievement
```
Days 1-6: Consistent savings → +60 points (6 × 10)
Day 7: Saved again → +10 (base) + 50 (streak bonus) = +60 points
Total for week: 120 points
Achievement: "7-Day Streak" 🔥
```

### Scenario 4: Challenge Completion
```
Active Challenge: "Weekend Warrior" - ≤12 kWh for 50 points
Saturday: Log 11.5 kWh
→ +10 (saved vs Friday)
→ +50 (challenge completed!)
→ Total: +60 points
→ Achievement: "Weekend Warrior"
```

### Scenario 5: Bad Day Recovery
```
Day 1: 15 kWh
Day 2: 20 kWh → -5 points (increased)
Day 3: 18 kWh → +10 points (back on track!)
```

## Motivational Messages

Based on the score, users receive dynamic feedback:

| Score | Message |
|-------|---------|
| ≥30 | 🌟 Incredible! You're an energy-saving champion! |
| 20-29 | 💚 Excellent work! Your planet thanks you! |
| 10-19 | 👏 Great job! Keep up the good work! |
| 1-9 | ✨ Nice! Every bit counts! |
| 0 | 📊 Good tracking! Try to reduce tomorrow! |
| <0 | 💡 Usage increased. Let's save energy tomorrow! |

## Anti-Gaming Measures

### 1. Unique Daily Logs
- Only one entry per date per family
- Can't log future dates
- Prevents duplicate scoring

### 2. Percentage Check
- Small increases (<5%) don't break streaks
- Accounts for normal usage variation
- Realistic expectations

### 3. Challenge One-Time Rewards
- Each challenge can only be completed once per family
- Prevents repeated claiming

### 4. Progressive Difficulty
- Higher levels require more points
- Maintains long-term engagement

## Database Storage

The scoring results are stored in multiple tables:

### energy_logs
```sql
INSERT INTO energy_logs (
    family_id, 
    date, 
    units_consumed, 
    calculated_score,
    percentage_change
)
```

### families
```sql
UPDATE families 
SET total_score = total_score + score
WHERE id = family_id
```

### streaks
```sql
UPDATE streaks 
SET current_streak = X,
    longest_streak = Y,
    last_entry_date = date
WHERE family_id = family_id
```

### achievements
```sql
INSERT INTO achievements (
    family_id,
    badge_name,
    badge_description
)
```

## Code Location

**Backend Service:**
`backend/services/scoringService.js`

**Key Methods:**
- `calculateScore()` - Main scoring engine
- `updateStreak()` - Streak management
- `checkChallenges()` - Challenge detection
- `updateLevel()` - Level progression
- `getMotivationalMessage()` - User feedback

## Testing the Algorithm

You can test the scoring by:

1. **Register a new family**
2. **Log energy for multiple consecutive days:**
   - Day 1: 20 kWh
   - Day 2: 18 kWh (expect +10)
   - Day 3: 16 kWh (expect +30 with bonus)
   - Continue for 7 days (expect +50 streak bonus)

3. **Watch your score grow!**

## Summary

The scoring algorithm creates a positive feedback loop:

1. **Track** daily energy usage
2. **Save** energy to earn points
3. **Maintain** streaks for bonuses
4. **Complete** challenges for rewards
5. **Level up** to unlock new titles
6. **Compete** with other families
7. **Celebrate** achievements

This psychology-driven approach makes energy conservation **fun, rewarding, and social**! 🌿
