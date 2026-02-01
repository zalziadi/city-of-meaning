# Progression System | نظام التقدم

## Anti-Gamification Principles

This system explicitly rejects:
- Levels
- Points
- Badges
- Achievements
- Leaderboards
- Streaks
- Rewards
- Unlockables

Progression is measured by **exposure count** and **pattern frequency**, not by "improvement" or "advancement."

---

## What Progression Means Here

Progression = More data about your patterns

NOT: "You are getting better"
NOT: "You are advancing"
NOT: "You are achieving"

ONLY: "Your patterns are becoming more visible"

---

## Progression Metrics

### Metric 1: Exposure Count | عدد مرات الكشف

```
Total number of times a player has been exposed to their patterns.

Calculation:
- Each 60-second scan = 1 exposure
- Each 64-second confrontation = 1 exposure
- No weighting (confrontation ≠ "more valuable")
```

**Display:**
```
عدد مرات الكشف: ٤٧
Exposure Count: 47
```

No interpretation. No "goal." Just the number.

---

### Metric 2: Pattern Repetition Frequency | تكرار الأنماط

```
How often the same pattern appears across exposures.

Tracked per Family:
- CONTROL: 12 appearances (25.5%)
- SAFETY: 9 appearances (19.1%)
- AUTONOMY: 8 appearances (17.0%)
- ...
```

**Display:**
```
الأنماط الأكثر تكرارًا | Most Repeated Patterns:

السيطرة (Control)     ████████████░░░░░░░░  25.5%
الأمان (Safety)       █████████░░░░░░░░░░░  19.1%
الاستقلال (Autonomy)  ████████░░░░░░░░░░░░  17.0%
```

No judgment. No suggestion that repetition is "bad."

---

### Metric 3: State Distribution | توزيع الحالات

```
Distribution of states across all confrontations.

TRIGGERED:  14 times (35%)
RESISTANT:  12 times (30%)
INTEGRATED: 10 times (25%)
AWARE:       4 times (10%)
```

**Display:**
```
توزيع حالات المواجهة | Confrontation State Distribution:

مُستَفَز (Triggered)   ██████████████░░░░░░  35%
مُقاوِم (Resistant)    ████████████░░░░░░░░  30%
مُتكامِل (Integrated)  ██████████░░░░░░░░░░  25%
واعٍ (Aware)          ████░░░░░░░░░░░░░░░░  10%
```

No hierarchy implied. "Aware" is not positioned as "better."

---

### Metric 4: Shadow vs. Higher Ratio | نسبة الظل إلى الفائق

```
Across all 60-second scans:

Shadow State:  28 times (70%)
Higher State:  12 times (30%)
```

**Display:**
```
نسبة الحالة | State Ratio:

الظل (Shadow)    ██████████████░░░░░░  70%
الفائق (Higher)  ██████░░░░░░░░░░░░░░  30%
```

---

### Metric 5: Decision Integrity Under Pressure | سلامة القرار تحت الضغط

```
Consistency of decision patterns when time pressure increases.

Measured by comparing:
- First 3 seconds of decision windows vs. last 2 seconds
- Early scans in session vs. late scans
- First confrontations vs. later confrontations

Integrity Score: How much pattern changes under pressure
- High consistency = pattern is stable (could be shadow OR higher)
- Low consistency = pattern is reactive to pressure
```

**Display:**
```
سلامة القرار | Decision Integrity:

تحت ضغط الوقت (Time Pressure):      ████████░░  78%
تحت ضغط المجموعة (Group Pressure):  █████░░░░░  52%
```

---

## Progression Path

### Stage 1: Individual Scan Only

```
Requirements: None
Access: 60-second scan only
Cooldown: 24 hours between scans
```

### Stage 2: Individual + Group

```
Requirements: 3 completed individual scans
Access: 60-second scan + 64-second confrontation
Cooldown:
  - 24 hours between scans
  - 4 hours between confrontations
  - Maximum 3 confrontations per day
```

### Stage 3: Full Pattern View

```
Requirements: 10 completed individual scans + 5 confrontations
Access: Full pattern history view
Shows: All metrics, historical data, pattern trends
```

---

## Anti-Addiction Measures

### Hard Limits

| Activity | Limit | Cooldown |
|----------|-------|----------|
| 60-second scan | 1 per day | 24 hours |
| 64-second confrontation | 3 per day | 4 hours minimum between |
| Total daily engagement | Maximum 15 minutes | — |

### No Notifications

- System sends ZERO push notifications
- No "come back" prompts
- No "you haven't played in X days" messages
- No daily reminders
- No streak tracking

### No Social Comparison

- No leaderboards
- No "you're in the top X%"
- No friend rankings
- No public profiles
- No sharing prompts

### Friction By Design

- Must re-read consent notice every session
- No "quick play" option
- No auto-start
- Deliberate delays between activities

---

## Anti-Ego Inflation Measures

### No Positive Feedback

The system NEVER says:
- "Great job"
- "You're improving"
- "Well done"
- "Keep it up"
- "You're doing well"
- "You're more aware than before"

### No Progress Celebration

- No animations for milestones
- No special sounds for achievements
- No congratulatory messages
- No "you've reached X exposures" fanfare

### Neutral Language Only

All system messages use neutral, observational language:

```
✗ WRONG: "Congratulations! You've become more aware!"
✓ RIGHT: "Exposure count: 50"

✗ WRONG: "You're making progress on your patterns!"
✓ RIGHT: "Pattern: CONTROL — 25.5% frequency"

✗ WRONG: "You achieved the AWARE state!"
✓ RIGHT: "State: AWARE"
```

---

## Pattern History View

After Stage 3 access, players can view their full history:

```
┌─────────────────────────────────────────────────────────────┐
│  سجل الأنماط | PATTERN HISTORY                               │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  فترة العرض | Period: [All Time ▼]                          │
│                                                             │
│  ─────────────────────────────────────────────────────────  │
│                                                             │
│  المسح الفردي | Individual Scans: 47                        │
│  المواجهات | Confrontations: 23                             │
│  إجمالي الكشف | Total Exposures: 70                          │
│                                                             │
│  ─────────────────────────────────────────────────────────  │
│                                                             │
│  العائلة الأكثر ظهورًا | Most Frequent Family:               │
│  السيطرة (Control) — 25.5%                                  │
│                                                             │
│  المجموعة الأكثر ظهورًا | Most Frequent Meta Group:          │
│  البقاء (Survival) — 62%                                    │
│                                                             │
│  ─────────────────────────────────────────────────────────  │
│                                                             │
│  تفاصيل... | Details...                                      │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Detail View (Expandable)

```
┌─────────────────────────────────────────────────────────────┐
│  تفاصيل المسح #47 | Scan #47 Details                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  التاريخ | Date: 2024-03-15                                 │
│  الوقت | Time: 14:32                                        │
│                                                             │
│  العائلة الأساسية | Primary Family: السيطرة (Control)        │
│  العائلة الثانوية | Secondary Family: الأمان (Safety)        │
│  الحالة | State: الظل (Shadow)                               │
│                                                             │
│  زمن الاستجابة | Response Times:                            │
│  S1: 2.3s | S2: 4.1s | S3: 1.8s | S4: 3.2s | S5: 2.9s | S6: 5.1s │
│                                                             │
│  لا يوجد تفسير متاح | No interpretation provided            │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## What Progression Does NOT Include

| Feature | Reason for Exclusion |
|---------|---------------------|
| Levels | Creates hierarchy, implies advancement |
| Points | Gamifies awareness, creates accumulation mindset |
| Badges | Rewards ego, creates collection behavior |
| Streaks | Creates compulsive engagement |
| Unlockables | Implies content is earned, not revealed |
| Leaderboards | Creates comparison and competition |
| Daily rewards | Creates addiction pattern |
| Progress bar | Implies linear advancement toward goal |

---

## Data Export

Players can export their raw data at any time:

```json
{
  "player_id": "anonymous_hash",
  "export_date": "2024-03-15",
  "total_exposures": 70,
  "scans": [...],
  "confrontations": [...],
  "family_frequencies": {...},
  "state_distributions": {...}
}
```

No interpretation included. Raw data only.

---

## Account Deletion

- Full data deletion available at any time
- No "are you sure?" manipulation
- No "we'll miss you" messaging
- Deletion is immediate and complete
- No 30-day "recovery" period designed to retain users
