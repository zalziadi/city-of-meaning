# System Architecture | هندسة النظام

## High-Level Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           CITY OF MEANING                                   │
│                          مدينة المعنى                                        │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                        PRESENTATION LAYER                           │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐              │   │
│  │  │   Web App    │  │  Mobile App  │  │   API Only   │              │   │
│  │  │   (PWA)      │  │  (Native)    │  │  (Future)    │              │   │
│  │  └──────────────┘  └──────────────┘  └──────────────┘              │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                    │                                        │
│                                    ▼                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                         API GATEWAY                                 │   │
│  │  • Authentication      • Rate Limiting      • Request Routing       │   │
│  │  • Cooldown Enforcement • Session Management                        │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                    │                                        │
│          ┌─────────────────────────┼─────────────────────────┐             │
│          ▼                         ▼                         ▼             │
│  ┌───────────────┐      ┌───────────────────┐      ┌───────────────┐      │
│  │  SCAN ENGINE  │      │ CONFRONTATION     │      │  PATTERN      │      │
│  │               │      │ ENGINE            │      │  ENGINE       │      │
│  │ • 60s Logic   │      │ • 64s Logic       │      │ • Analysis    │      │
│  │ • Scenario    │      │ • Group Matching  │      │ • Frequency   │      │
│  │   Selection   │      │ • Vote Processing │      │ • History     │      │
│  │ • State Calc  │      │ • State Calc      │      │ • Metrics     │      │
│  └───────────────┘      └───────────────────┘      └───────────────┘      │
│          │                         │                         │             │
│          └─────────────────────────┼─────────────────────────┘             │
│                                    ▼                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                         DATA LAYER                                  │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐              │   │
│  │  │   Player     │  │   Scenario   │  │   Pattern    │              │   │
│  │  │   Store      │  │   Store      │  │   Store      │              │   │
│  │  └──────────────┘  └──────────────┘  └──────────────┘              │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Component Details

### 1. Presentation Layer

#### Web Application (PWA)
```
Technology: React/Vue (TBD)
Features:
  - Offline capability (scenarios cached)
  - RTL-first design
  - Responsive (mobile-first)
  - No native dependencies
  - Installable

Constraints:
  - No background notifications
  - No push capabilities (by design)
  - Minimal JavaScript bundle
```

#### Mobile Application
```
Technology: React Native / Flutter (TBD)
Platforms: iOS, Android
Features:
  - Native performance for timing precision
  - Offline scan capability
  - Background audio for tones only

Constraints:
  - No push notifications
  - No tracking SDKs
  - No analytics beyond anonymous aggregates
```

---

### 2. API Gateway

#### Authentication
```
Method: Anonymous token-based
Flow:
  1. User opens app
  2. Device generates unique hash (not device ID)
  3. Hash becomes player identifier
  4. No email/password required
  5. Optional: Email for data recovery only

Security:
  - Tokens expire after 30 days inactivity
  - No persistent tracking
  - HTTPS only
```

#### Rate Limiting
```
Limits:
  - Scan requests: 1 per 24 hours per player
  - Confrontation requests: 3 per day, 4-hour gaps
  - API calls: 100 per hour (prevent abuse)

Enforcement:
  - Server-side only (client can't bypass)
  - Cooldown stored in database, not client
```

#### Cooldown Enforcement
```
┌─────────────────────────────────────────────────────────────┐
│                   COOLDOWN LOGIC                            │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  scan_request():                                            │
│    last_scan = get_last_scan_time(player_id)                │
│    if (now - last_scan) < 24_hours:                         │
│      return COOLDOWN_ACTIVE, remaining_time                 │
│    else:                                                    │
│      return ALLOWED                                         │
│                                                             │
│  confrontation_request():                                   │
│    today_count = get_today_confrontations(player_id)        │
│    last_conf = get_last_confrontation_time(player_id)       │
│                                                             │
│    if today_count >= 3:                                     │
│      return DAILY_LIMIT_REACHED                             │
│    if (now - last_conf) < 4_hours:                          │
│      return COOLDOWN_ACTIVE, remaining_time                 │
│    else:                                                    │
│      return ALLOWED                                         │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

### 3. Scan Engine

#### Scenario Selection
```
Algorithm:
  1. Get player's scan history
  2. Identify least-shown family pairs
  3. Select from scenario pool for target family pair
  4. Exclude recently shown scenarios (last 30 days)
  5. Random selection from remaining pool
  6. Return 6 scenarios (one per family pair)

Balancing:
  - Each family pair should be tested equally over time
  - No scenario repeated within 30-day window
  - Minimum 20 scenarios per family pair ensures variety
```

#### 60-Second Timer
```
Implementation:
  - Server-authoritative timing
  - Client displays countdown but doesn't control
  - Response timestamps validated server-side
  - Late responses (after 7s window) default to Option A

Precision:
  - Millisecond precision for response times
  - Network latency accounted for (grace period: 500ms)
```

#### State Calculation
```
Inputs:
  - 6 decisions (A, B, or null)
  - 6 response times (milliseconds)

Process:
  1. Calculate family weights from decisions
  2. Identify primary and secondary families
  3. Calculate average response time
  4. Calculate pattern consistency
  5. Determine Shadow vs. Higher state

Output:
  - Primary Family
  - Secondary Family
  - Meta Group
  - State (Shadow/Higher)
```

---

### 4. Confrontation Engine

#### Group Matching
```
Algorithm:
  1. Player requests confrontation
  2. Add to waiting pool for their Meta Group
  3. Check for valid pairings:
     - Opposing Meta Group has 3+ waiting
     - No player overlap from recent matches
  4. If valid pairing found:
     - Extract players from pools
     - Create confrontation session
     - Notify all players
  5. If no pairing (timeout 5 min):
     - Offer to wait or cancel

Priority Pairings:
  1. SURVIVAL vs RELATIONAL
  2. IDENTITY vs EXISTENTIAL
  3. SURVIVAL vs EXISTENTIAL
  4. IDENTITY vs RELATIONAL
```

#### Vote Processing
```
Real-time vote handling:
  - WebSocket connection per player
  - Vote changes broadcast to group members
  - Server maintains authoritative vote state
  - Client displays aggregated distribution only

Vote storage:
  - Full vote history stored (for state calculation)
  - Individual votes anonymized in display
  - Timestamps for each vote change
```

#### 64-Second Timer
```
Phases:
  [0-4s]   ENTRY        - Groups see labels
  [4-8s]   REVEAL       - Dilemma shown
  [8-40s]  DELIBERATE   - Voting active
  [40-48s] LOCK         - Voting frozen, majority calculated
  [48-56s] EXPOSE       - Both positions revealed
  [56-64s] STATE        - States calculated and shown

Server controls all phase transitions.
Client cannot advance or delay phases.
```

---

### 5. Pattern Engine

#### Pattern Analysis
```
Per-player calculations:
  - Family frequency distribution
  - Meta Group frequency distribution
  - State distribution (Shadow/Higher)
  - Confrontation state distribution
  - Decision integrity metrics

Aggregations:
  - All-time totals
  - Last 30 days
  - Last 7 days
  - Trend direction (increasing/decreasing/stable)
```

#### History Storage
```
Retention:
  - Full history retained indefinitely
  - Player can request full export
  - Player can request full deletion

Anonymization:
  - Player IDs are hashed
  - No PII in pattern data
  - Aggregate data fully anonymized
```

---

### 6. Data Layer

#### Player Store
```
Schema: See /schemas/player.schema.json

Contents:
  - Player ID (hash)
  - Creation timestamp
  - Last activity
  - Current Meta Group assignment
  - Cooldown states
  - Consent records
```

#### Scenario Store
```
Schema: See /schemas/scenario.schema.json

Contents:
  - Scenario ID
  - Language/region
  - Family pair
  - Situation text (AR/EN)
  - Option A text (AR/EN)
  - Option B text (AR/EN)
  - Active/inactive status
```

#### Pattern Store
```
Schema: See /schemas/pattern.schema.json

Contents:
  - All scan results
  - All confrontation results
  - Aggregated metrics
  - Historical trends
```

---

## Data Flow Diagrams

### Individual Scan Flow

```
┌──────────┐     ┌──────────┐     ┌──────────┐     ┌──────────┐
│  Client  │────▶│   API    │────▶│  Scan    │────▶│ Scenario │
│          │     │ Gateway  │     │  Engine  │     │  Store   │
└──────────┘     └──────────┘     └──────────┘     └──────────┘
     │                │                │                │
     │   1. Request   │                │                │
     │   scan         │                │                │
     │ ──────────────▶│                │                │
     │                │  2. Validate   │                │
     │                │  cooldown      │                │
     │                │ ──────────────▶│                │
     │                │                │  3. Select     │
     │                │                │  scenarios     │
     │                │                │ ──────────────▶│
     │                │                │                │
     │                │                │◀────────────── │
     │                │                │  4. Return     │
     │                │◀────────────── │  scenarios     │
     │◀────────────── │                │                │
     │  5. Display    │                │                │
     │  scenarios     │                │                │
     │                │                │                │
     │  [60 seconds of decisions]      │                │
     │                │                │                │
     │  6. Submit     │                │                │
     │  responses     │                │                │
     │ ──────────────▶│                │                │
     │                │ ──────────────▶│                │
     │                │                │  7. Calculate  │
     │                │                │  result        │
     │                │◀────────────── │                │
     │◀────────────── │  8. Return     │                │
     │  9. Display    │  result        │                │
     │  result        │                │                │
```

### Group Confrontation Flow

```
┌────────┐ ┌────────┐    ┌─────────┐    ┌─────────────┐    ┌─────────┐
│Player 1│ │Player 2│... │   API   │    │Confrontation│    │ Pattern │
│        │ │        │    │ Gateway │    │   Engine    │    │ Store   │
└────────┘ └────────┘    └─────────┘    └─────────────┘    └─────────┘
    │          │              │                │                │
    │  Request │              │                │                │
    │─────────────────────────▶                │                │
    │          │              │   Add to pool  │                │
    │          │              │───────────────▶│                │
    │          │  Request     │                │                │
    │          │──────────────▶                │                │
    │          │              │   Add to pool  │                │
    │          │              │───────────────▶│                │
    │          │              │                │                │
    │          │              │                │  Match found   │
    │          │              │◀───────────────│                │
    │          │              │                │                │
    │◀─────────│◀─────────────│  Session start │                │
    │          │              │                │                │
    │     [64 seconds with WebSocket votes]    │                │
    │          │              │                │                │
    │  Votes   │              │                │                │
    │─────────────────────────────────────────▶│                │
    │          │   Votes      │                │                │
    │          │──────────────────────────────▶│                │
    │          │              │                │                │
    │◀─────────│◀─────────────│◀───────────────│  Broadcast     │
    │          │              │                │  distributions │
    │          │              │                │                │
    │          │              │                │  [At 64s]      │
    │          │              │                │  Calculate     │
    │          │              │                │  states        │
    │          │              │                │───────────────▶│
    │          │              │                │                │
    │◀─────────│◀─────────────│◀───────────────│  Final result  │
    │          │              │                │                │
```

---

## Technology Recommendations

### Backend
```
Primary: Node.js (TypeScript) or Go
Rationale:
  - High concurrency for WebSocket connections
  - Low latency for timing-critical operations
  - Strong typing for data integrity

Database: PostgreSQL
  - JSONB for flexible pattern storage
  - Strong consistency for cooldown enforcement
  - Proven reliability

Cache: Redis
  - Waiting pools for matchmaking
  - Session state
  - Rate limiting

Real-time: WebSocket (ws/Socket.io)
  - Vote broadcasting
  - Timer synchronization
```

### Frontend
```
Web: React or Vue with TypeScript
Mobile: React Native or Flutter

Requirements:
  - RTL support built-in
  - Minimal bundle size
  - Offline capability
  - Accessibility (WCAG 2.1 AA)
```

---

## Security Considerations

```
┌─────────────────────────────────────────────────────────────┐
│                    SECURITY LAYERS                          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Transport:                                                 │
│    • HTTPS only (HSTS enabled)                             │
│    • TLS 1.3 minimum                                        │
│    • Certificate pinning on mobile                          │
│                                                             │
│  Authentication:                                            │
│    • Token-based (JWT or similar)                          │
│    • No password storage (anonymous by default)             │
│    • Token rotation on sensitive operations                 │
│                                                             │
│  Data:                                                      │
│    • At-rest encryption for pattern data                    │
│    • No PII collection                                      │
│    • Player IDs are irreversible hashes                     │
│                                                             │
│  API:                                                       │
│    • Rate limiting                                          │
│    • Input validation                                       │
│    • Output sanitization                                    │
│    • CORS restrictions                                      │
│                                                             │
│  Timing:                                                    │
│    • Server-authoritative (client cannot manipulate)        │
│    • Timestamp validation                                   │
│    • Replay attack prevention                               │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## Deployment Architecture

```
Production:

┌─────────────────────────────────────────────────────────────┐
│                         CDN                                 │
│                   (Static Assets)                           │
└─────────────────────────────────────────────────────────────┘
                            │
┌─────────────────────────────────────────────────────────────┐
│                    Load Balancer                            │
│                   (HTTPS Termination)                       │
└─────────────────────────────────────────────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        ▼                   ▼                   ▼
┌───────────────┐   ┌───────────────┐   ┌───────────────┐
│   API Server  │   │   API Server  │   │   API Server  │
│   Instance 1  │   │   Instance 2  │   │   Instance N  │
└───────────────┘   └───────────────┘   └───────────────┘
        │                   │                   │
        └───────────────────┼───────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        ▼                   ▼                   ▼
┌───────────────┐   ┌───────────────┐   ┌───────────────┐
│   PostgreSQL  │   │     Redis     │   │   File Store  │
│   (Primary)   │   │   (Cluster)   │   │   (Scenarios) │
└───────────────┘   └───────────────┘   └───────────────┘
        │
        ▼
┌───────────────┐
│   PostgreSQL  │
│   (Replica)   │
└───────────────┘
```

---

## Monitoring (Non-Engagement Metrics)

### What We Monitor

| Metric | Purpose |
|--------|---------|
| API response times | Performance |
| Error rates | Reliability |
| Database connections | Capacity |
| WebSocket connections | Real-time health |
| Matchmaking wait times | User experience |

### What We Do NOT Monitor

| Metric | Reason |
|--------|--------|
| User engagement depth | Avoids optimization for addiction |
| Session duration | Avoids time-on-app focus |
| Feature click rates | Avoids A/B testing for engagement |
| Conversion funnels | Avoids growth hacking |
