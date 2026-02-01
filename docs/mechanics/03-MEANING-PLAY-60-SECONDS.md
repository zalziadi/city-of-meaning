# Meaning Play: 60-Second Scan | لعبة المعنى: مسح الستين ثانية

## Purpose

Scan awareness patterns in exactly 60 seconds. No interpretation. No advice. No emotional engagement. One input, one output.

---

## Core Rules

1. **Exactly 60 seconds** — No extension, no pause, no restart
2. **Binary decisions only** — A or B, never C
3. **No explanation** — Questions are presented without context
4. **No feedback during play** — Silence until completion
5. **Deterministic output** — Same inputs always produce same result
6. **One result only** — Single pattern identification

---

## Technical Specifications

### Timing Structure

```
TOTAL: 60 seconds

[0-3s]    Entry tone (awareness marker)
[3-10s]   Scenario 1 — Decision window: 7 seconds
[10-12s]  Transition tone
[12-19s]  Scenario 2 — Decision window: 7 seconds
[19-21s]  Transition tone
[21-28s]  Scenario 3 — Decision window: 7 seconds
[28-30s]  Transition tone
[30-37s]  Scenario 4 — Decision window: 7 seconds
[37-39s]  Transition tone
[39-46s]  Scenario 5 — Decision window: 7 seconds
[46-48s]  Transition tone
[48-55s]  Scenario 6 — Decision window: 7 seconds
[55-60s]  Exit tone + Result calculation
```

### Decision Windows
- 6 scenarios total
- 7 seconds per decision
- No answer = default to Option A
- Response locks immediately upon selection

---

## Scenario Design Principles

### Scenario Structure

Each scenario presents:
```
┌─────────────────────────────────────────┐
│  SITUATION (2-3 seconds to read)        │
├─────────────────────────────────────────┤
│  [A] Response Option A                  │
│  [B] Response Option B                  │
└─────────────────────────────────────────┘
```

### Scenario Requirements

1. **No right answer** — Both options reveal patterns, neither is "correct"
2. **No obvious virtue** — Neither option should appear morally superior
3. **Genuine dilemma** — Real tension between options
4. **Family activation** — Each scenario targets specific family pairs
5. **Arabic-first language** — Concise, direct, culturally neutral

---

## Scenario-to-Family Mapping

| Scenario | Family Pair Tested | Tension Axis |
|----------|-------------------|--------------|
| 1 | Control vs. Autonomy | Order vs. Freedom |
| 2 | Safety vs. Connection | Protection vs. Exposure |
| 3 | Recognition vs. Truth | Being seen vs. Being honest |
| 4 | Competence vs. Belonging | Excellence vs. Conformity |
| 5 | Justice vs. Impact | Fairness vs. Effectiveness |
| 6 | Meaning vs. Certainty | Purpose vs. Knowledge |

---

## Sample Scenarios (Arabic Primary)

### Scenario 1: Control vs. Autonomy

**AR:**
```
موقف: يُعرض عليك قيادة مشروع مهم. الفريق فوضوي لكن مبدع.

[أ] تضع قواعد صارمة من البداية
[ب] تترك الفريق يعمل بطريقته
```

**EN:**
```
Situation: You're offered to lead an important project. The team is chaotic but creative.

[A] You set strict rules from the start
[B] You let the team work their own way
```

### Scenario 2: Safety vs. Connection

**AR:**
```
موقف: شخص جديد يريد الاقتراب منك بسرعة. نواياه غير واضحة.

[أ] تحافظ على مسافة حتى تفهم أكثر
[ب] تفتح المجال وترى ما يحدث
```

**EN:**
```
Situation: A new person wants to get close to you quickly. Their intentions are unclear.

[A] You maintain distance until you understand more
[B] You open up and see what happens
```

### Scenario 3: Recognition vs. Truth

**AR:**
```
موقف: عملك ممتاز لكن منسوب لشخص آخر. تصحيح الأمر سيُحرج الجميع.

[أ] تصحح المعلومة علنًا
[ب] تتركها تمر بصمت
```

**EN:**
```
Situation: Your excellent work is credited to someone else. Correcting it will embarrass everyone.

[A] You correct the information publicly
[B] You let it pass silently
```

### Scenario 4: Competence vs. Belonging

**AR:**
```
موقف: مجموعتك تتخذ قرارًا تعرف أنه خاطئ. معارضتك ستعزلك.

[أ] تعارض وتشرح الخطأ
[ب] توافق وتبقى مع المجموعة
```

**EN:**
```
Situation: Your group is making a decision you know is wrong. Opposing will isolate you.

[A] You oppose and explain the error
[B] You agree and stay with the group
```

### Scenario 5: Justice vs. Impact

**AR:**
```
موقف: يمكنك تحقيق نتيجة كبيرة بتجاوز شخص يستحق الفرصة.

[أ] تنتظر وتعطي الشخص فرصته
[ب] تتقدم وتحقق النتيجة
```

**EN:**
```
Situation: You can achieve a big result by bypassing someone who deserves the chance.

[A] You wait and give the person their chance
[B] You move forward and achieve the result
```

### Scenario 6: Meaning vs. Certainty

**AR:**
```
موقف: اكتشفت أن قناعة أساسية لديك قد تكون خاطئة.

[أ] تبحث بعمق حتى لو انهار كل شيء
[ب] تحافظ على القناعة التي تعطيك اتجاهًا
```

**EN:**
```
Situation: You discover that a core belief of yours might be wrong.

[A] You investigate deeply even if everything collapses
[B] You maintain the belief that gives you direction
```

---

## Decision Processing Logic

### Scoring Matrix

Each answer maps to family activation weights:

```
Scenario 1:
  A → Control +2, Autonomy -1
  B → Autonomy +2, Control -1

Scenario 2:
  A → Safety +2, Connection -1
  B → Connection +2, Safety -1

Scenario 3:
  A → Truth +2, Recognition +1 (correcting = both)
  B → Recognition -1, Truth -1 (avoiding = neither)

Scenario 4:
  A → Competence +2, Belonging -1
  B → Belonging +2, Competence -1

Scenario 5:
  A → Justice +2, Impact -1
  B → Impact +2, Justice -1

Scenario 6:
  A → Truth +2, Certainty -1, Meaning +1
  B → Certainty +2, Meaning +1, Truth -1
```

### Pattern Calculation

```
1. Sum family weights from all 6 scenarios
2. Identify highest positive family (Primary)
3. Identify second highest (Secondary)
4. Identify lowest negative (Shadow Rejection)
5. Map to Meta Group based on Primary + Secondary
```

---

## Output Generation

### Result Structure

```
┌─────────────────────────────────────────────────────────────┐
│  نتيجة المسح | SCAN RESULT                                  │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  النمط النشط | Active Pattern:                              │
│  ─────────────────────────────────                          │
│  [FAMILY NAME - AR]                                         │
│  [Family Name - EN]                                         │
│                                                             │
│  الحالة | State:                                            │
│  ─────────────────────────────────                          │
│  ○ Shadow (الظل) | ● Higher (الفائق)                        │
│                                                             │
│  المجموعة | Meta Group:                                     │
│  ─────────────────────────────────                          │
│  [GROUP NAME]                                               │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Shadow vs. Higher Detection

The system determines Shadow or Higher based on:

```
IF (response_time_average < 2.5 seconds)
  AND (no_answer_count == 0)
  AND (pattern_consistency > 80%)
THEN state = "Higher"

ELSE state = "Shadow"
```

**Logic:**
- Rapid, consistent responses suggest reactive pattern (Shadow)
- BUT also suggest clarity if combined with consistency
- No answers suggest avoidance (Shadow)
- Inconsistency suggests confusion (Shadow)

### Detailed Detection Rules

| Condition | Interpretation | State |
|-----------|---------------|-------|
| Fast + Consistent + Complete | Clear pattern, possibly reactive | Shadow |
| Fast + Inconsistent + Complete | Confused reactivity | Shadow |
| Slow + Consistent + Complete | Deliberate pattern, awareness | Higher |
| Slow + Inconsistent + Complete | Genuine uncertainty, exploration | Higher |
| Any + Any + Incomplete (skipped) | Avoidance pattern | Shadow |

---

## Flowchart

```
                         ┌─────────────┐
                         │   START     │
                         │  [0:00]     │
                         └──────┬──────┘
                                │
                         ┌──────▼──────┐
                         │ Entry Tone  │
                         │  [0:00-0:03]│
                         └──────┬──────┘
                                │
            ┌───────────────────┴───────────────────┐
            │                                       │
     ┌──────▼──────┐                               │
     │ Scenario 1  │                               │
     │ [0:03-0:10] │                               │
     └──────┬──────┘                               │
            │                                       │
     ┌──────▼──────┐                               │
     │  Decision   │──── A or B or Timeout ────────┤
     │   Input     │                               │
     └──────┬──────┘                               │
            │                                       │
     ┌──────▼──────┐                               │
     │ Store:      │                               │
     │ - Choice    │                               │
     │ - Time      │                               │
     └──────┬──────┘                               │
            │                                       │
            ├───────────────────────────────────────┤
            │         [Repeat x5 more]              │
            │         Scenarios 2-6                 │
            ├───────────────────────────────────────┤
            │                                       │
     ┌──────▼──────┐                               │
     │ Exit Tone   │                               │
     │ [0:55-0:57] │                               │
     └──────┬──────┘                               │
            │                                       │
     ┌──────▼──────┐                               │
     │ Calculate:  │                               │
     │ - Weights   │                               │
     │ - Primary   │                               │
     │ - Secondary │                               │
     │ - State     │                               │
     └──────┬──────┘                               │
            │                                       │
     ┌──────▼──────┐                               │
     │  Display    │                               │
     │  Result     │                               │
     │  [0:57-1:00]│                               │
     └──────┬──────┘                               │
            │                                       │
     ┌──────▼──────┐                               │
     │    END      │                               │
     └─────────────┘                               │
```

---

## Implementation Notes

### No Retry Policy
- Once started, cannot restart
- Result is recorded permanently
- Player can do another scan after 24 hours minimum

### No Explanation Policy
- Result is displayed without interpretation
- No text explaining what the family "means"
- No suggestion for "improvement"
- User must derive meaning independently

### Sound Design
- Entry tone: Single, neutral frequency (440Hz, 1s)
- Transition tone: Brief click (100ms)
- Exit tone: Two-tone sequence (440Hz + 880Hz, 1.5s)
- No music, no emotional audio cues

### Visual Design
- Monochrome interface (white text on dark)
- No animations except timer countdown
- No progress bar showing "how you're doing"
- Result appears instantly, no dramatic reveal

---

## Data Captured

For each scan:
```json
{
  "scan_id": "uuid",
  "timestamp": "ISO-8601",
  "decisions": [
    {
      "scenario": 1,
      "choice": "A|B|null",
      "response_time_ms": 3200
    }
    // ... scenarios 2-6
  ],
  "result": {
    "primary_family": "CONTROL",
    "secondary_family": "SAFETY",
    "shadow_rejection": "CONNECTION",
    "meta_group": "SURVIVAL",
    "state": "SHADOW|HIGHER",
    "pattern_consistency": 0.83
  }
}
```

---

## Anti-Gaming Measures

1. **Scenario rotation** — 20+ scenarios per family pair, randomly selected
2. **No preview** — Cannot see scenarios before starting
3. **No review** — Cannot see which scenarios were shown after
4. **Time pressure** — 7 seconds prevents deliberate manipulation
5. **Cooldown** — 24-hour minimum between scans prevents pattern memorization
