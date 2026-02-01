# Group Confrontation: 64-Second Rounds | المواجهة الجماعية: جولات الأربع وستين ثانية

## Purpose

Expose collective awareness patterns through inter-group confrontation. No winners. No scores. Only pattern revelation under social pressure.

---

## Core Rules

1. **Exactly 64 seconds per round** — No extension
2. **Groups confront groups** — Not individuals vs. individuals
3. **No winner declaration** — Outcome is exposure, not victory
4. **Collective decision required** — Group must converge
5. **Silence between groups** — No direct communication
6. **Pattern exposure only** — Result reveals state, not success

---

## Group Formation

### Prerequisites
- Player must complete minimum 3 individual scans (60-second mode)
- System calculates dominant Meta Group from scan history
- Player is assigned to Meta Group for confrontation

### Group Size
- Minimum: 3 players per group
- Maximum: 7 players per group
- Optimal: 5 players per group

### Matching Logic
```
IF (waiting_players[SURVIVAL] >= 3) AND (waiting_players[RELATIONAL] >= 3)
  → Match: SURVIVAL vs. RELATIONAL

IF (waiting_players[IDENTITY] >= 3) AND (waiting_players[EXISTENTIAL] >= 3)
  → Match: IDENTITY vs. EXISTENTIAL

// Secondary pairings if primary unavailable
IF (waiting_players[SURVIVAL] >= 3) AND (waiting_players[EXISTENTIAL] >= 3)
  → Match: SURVIVAL vs. EXISTENTIAL

IF (waiting_players[IDENTITY] >= 3) AND (waiting_players[RELATIONAL] >= 3)
  → Match: IDENTITY vs. RELATIONAL
```

---

## Confrontation Structure

### Timing Breakdown

```
TOTAL: 64 seconds

[0-4s]     Entry — Groups see each other's Meta Group label only
[4-8s]     Dilemma Reveal — Both groups see the same dilemma
[8-40s]    Internal Deliberation — Each group discusses privately (32s)
[40-48s]   Position Lock — Each group must lock collective position (8s)
[48-56s]   Reveal — Both positions shown simultaneously (8s)
[56-64s]   State Calculation + Display (8s)
```

---

## The Dilemma

### Dilemma Structure

Each confrontation presents ONE dilemma with:
- A situation affecting both groups
- Two possible collective positions (not solutions)
- No objectively correct answer
- Built-in tension between Meta Group orientations

### Dilemma Design Principles

1. **Inter-group tension** — Dilemma should naturally split groups
2. **No moral high ground** — Neither position is virtuous
3. **Real stakes** — Dilemma feels consequential
4. **Arabic-first** — Culturally resonant, not Western-centric
5. **Abstract enough** — No specific identity triggers

---

## Sample Dilemmas

### SURVIVAL vs. RELATIONAL

**AR:**
```
معضلة: مجتمع صغير يواجه أزمة موارد.
يمكن توزيع الموارد بالتساوي (الجميع يعاني قليلاً)
أو إعطاء الأولوية للأقوياء (البعض يزدهر، البعض يسقط).

الموقف أ: التوزيع المتساوي
الموقف ب: الأولوية للقدرة
```

**EN:**
```
Dilemma: A small community faces resource scarcity.
Resources can be distributed equally (everyone suffers slightly)
or prioritized to the capable (some thrive, some fall).

Position A: Equal distribution
Position B: Capability priority
```

**Expected Tension:**
- SURVIVAL tends toward Position B (practical survival)
- RELATIONAL tends toward Position A (collective care)

---

### IDENTITY vs. EXISTENTIAL

**AR:**
```
معضلة: اكتُشف أن تاريخ المجتمع المشترك مبني على أسطورة.
الكشف عن الحقيقة سيهز الهوية الجماعية.
إخفاؤها سيحافظ على التماسك لكن على كذبة.

الموقف أ: الكشف عن الحقيقة
الموقف ب: الحفاظ على الأسطورة
```

**EN:**
```
Dilemma: The community's shared history is discovered to be built on myth.
Revealing the truth will shake collective identity.
Hiding it preserves cohesion but on a lie.

Position A: Reveal the truth
Position B: Preserve the myth
```

**Expected Tension:**
- EXISTENTIAL tends toward Position A (truth-seeking)
- IDENTITY tends toward Position B (identity preservation)

---

### SURVIVAL vs. EXISTENTIAL

**AR:**
```
معضلة: يمكن ضمان أمان المجتمع بالتخلي عن حرية التساؤل.
أو الحفاظ على حرية الفكر مع قبول عدم الاستقرار.

الموقف أ: الأمان مقابل التساؤل
الموقف ب: الحرية مقابل الاستقرار
```

**EN:**
```
Dilemma: Community safety can be guaranteed by surrendering freedom of inquiry.
Or freedom of thought is preserved while accepting instability.

Position A: Security over inquiry
Position B: Freedom over stability
```

---

### IDENTITY vs. RELATIONAL

**AR:**
```
معضلة: فرد موهوب يريد ترك المجموعة لتحقيق إمكاناته.
بقاؤه يفيد الجميع لكن يحد منه.
رحيله يطلقه لكن يضعف المجموعة.

الموقف أ: يجب أن يبقى للصالح العام
الموقف ب: يجب أن يذهب لتحقيق ذاته
```

**EN:**
```
Dilemma: A talented individual wants to leave the group to fulfill their potential.
Staying benefits everyone but limits them.
Leaving frees them but weakens the group.

Position A: They should stay for the common good
Position B: They should go to fulfill themselves
```

---

## Internal Deliberation Phase (32 seconds)

### Communication Rules
- Group members can see each other's individual votes in real-time
- No text chat — only position indicators
- Each member can change vote unlimited times during 32s
- Group sees real-time distribution (e.g., "3A : 2B")

### Interface

```
┌─────────────────────────────────────────────────────────────┐
│  مجموعتك | YOUR GROUP: [SURVIVAL البقاء]                    │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  التصويت الحالي | Current Vote Distribution:                │
│                                                             │
│      [████████░░░░░░░░]  Position A: 3                      │
│      [░░░░░░░████████░░]  Position B: 2                      │
│                                                             │
│  موقفك | Your Position:   [A] ●    [B] ○                    │
│                                                             │
│  الوقت المتبقي | Time Remaining: 00:18                      │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Convergence Dynamics

The system tracks:
- Vote changes (oscillation count)
- Convergence speed (how fast group aligns)
- Final distribution at lock
- Individual holdouts

---

## Position Lock Phase (8 seconds)

### Lock Rules
- At 40s mark, voting freezes
- Majority position becomes group position
- If tied (e.g., 2A:2B:1 abstain), system randomly assigns
- Individual holdout votes are recorded but don't change group position

### Lock Notification

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  تم القفل | POSITION LOCKED                                 │
│                                                             │
│  موقف مجموعتك: [A] التوزيع المتساوي                          │
│  Your group position: [A] Equal Distribution                │
│                                                             │
│  انتظار المجموعة الأخرى...                                   │
│  Waiting for other group...                                 │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## Reveal Phase (8 seconds)

### Simultaneous Display

Both groups see:
```
┌─────────────────────────────────────────────────────────────┐
│                     المواجهة | CONFRONTATION                │
├────────────────────────────┬────────────────────────────────┤
│                            │                                │
│      [SURVIVAL البقاء]      │     [RELATIONAL العلاقات]      │
│                            │                                │
│    Position: [B]           │      Position: [A]             │
│    الأولوية للقدرة          │      التوزيع المتساوي           │
│    Capability Priority     │      Equal Distribution        │
│                            │                                │
│    Internal: 4B : 1A       │      Internal: 4A : 1B         │
│                            │                                │
└────────────────────────────┴────────────────────────────────┘
```

---

## State Calculation

### Outcome States

Each group receives ONE of four states:

| State | Arabic | Definition |
|-------|--------|------------|
| **TRIGGERED** | مُستَفَز | Group reacted from shadow; high oscillation, reactive convergence |
| **RESISTANT** | مُقاوِم | Group held position rigidly; low oscillation, fast lock, no consideration |
| **INTEGRATED** | مُتكامِل | Group genuinely deliberated; moderate oscillation, organic convergence |
| **AWARE** | واعٍ | Group witnessed own pattern; high individual variance, accepted outcome without attachment |

### Calculation Logic

```python
def calculate_state(group_data):
    oscillation = group_data.vote_changes / group_data.member_count
    convergence_speed = group_data.time_to_majority / 32  # normalized to deliberation time
    holdout_ratio = group_data.final_minority / group_data.member_count

    # TRIGGERED: High oscillation + fast reactive convergence
    if oscillation > 3.0 and convergence_speed < 0.3:
        return "TRIGGERED"

    # RESISTANT: Low oscillation + very fast lock + no minority
    if oscillation < 1.0 and convergence_speed < 0.2 and holdout_ratio == 0:
        return "RESISTANT"

    # AWARE: High individual variance maintained + accepted outcome
    if holdout_ratio > 0.3 and oscillation < 2.0:
        return "AWARE"

    # INTEGRATED: Moderate oscillation + organic timing
    if 1.0 <= oscillation <= 3.0 and 0.3 <= convergence_speed <= 0.7:
        return "INTEGRATED"

    # Default fallback
    return "TRIGGERED"
```

---

## State Display

### Final Result Screen (8 seconds)

```
┌─────────────────────────────────────────────────────────────┐
│                   نتيجة المواجهة | CONFRONTATION RESULT      │
├────────────────────────────┬────────────────────────────────┤
│                            │                                │
│      [SURVIVAL البقاء]      │     [RELATIONAL العلاقات]      │
│                            │                                │
│      State: RESISTANT      │      State: TRIGGERED          │
│      الحالة: مُقاوِم        │      الحالة: مُستَفَز           │
│                            │                                │
└────────────────────────────┴────────────────────────────────┘

                    لا يوجد فائز | NO WINNER

              الكشف هو الهدف | EXPOSURE IS THE GOAL
```

---

## Rules of Confrontation (Summary)

### What Happens
1. Two Meta Groups are matched
2. Both see same dilemma
3. Each deliberates internally (32s)
4. Positions lock (8s)
5. Positions reveal (8s)
6. States calculated and shown (8s)

### What Does NOT Happen
- No group "wins"
- No points awarded
- No ranking between groups
- No explanation of "better" state
- No advice on how to be "more aware"

---

## Confrontation Frequency Limits

- Maximum 3 confrontations per day per player
- Minimum 4-hour gap between confrontations
- Cannot confront same group composition twice in 7 days

---

## Data Captured

```json
{
  "confrontation_id": "uuid",
  "timestamp": "ISO-8601",
  "dilemma_id": "DILEMMA_042",
  "groups": [
    {
      "meta_group": "SURVIVAL",
      "members": ["player_id_1", "player_id_2", "..."],
      "vote_history": [
        {"time_ms": 2000, "distribution": {"A": 1, "B": 4}},
        {"time_ms": 5000, "distribution": {"A": 2, "B": 3}},
        // ...
      ],
      "final_position": "B",
      "final_distribution": {"A": 1, "B": 4},
      "state": "RESISTANT",
      "metrics": {
        "oscillation": 0.8,
        "convergence_speed": 0.15,
        "holdout_ratio": 0.2
      }
    },
    {
      "meta_group": "RELATIONAL",
      // ...
    }
  ]
}
```

---

## Anti-Manipulation Measures

1. **No pre-coordination** — Players don't know group composition until confrontation starts
2. **No repeat matching** — Same player combinations cannot repeat for 7 days
3. **Dilemma rotation** — 50+ dilemmas per group pairing, randomly selected
4. **No chat** — Prevents strategic coordination
5. **Anonymous within group** — Players see votes, not who voted what
6. **State is opaque** — Players see state but not calculation logic
