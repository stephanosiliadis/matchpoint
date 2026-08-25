# Matchpoint — Product Requirements Document

**Product:** Matchpoint
**Type:** Dynamic Tennis Match Journal / Career Statistics Dashboard
**Framework:** Next.js
**UI:** shadcn/ui + Radix UI
**Primary Font:** Inter
**Stats Font:** JetBrains Mono
**Design Inspiration:** ATP professional tennis websites and tournament dashboards

---

## 1. Product Overview

Matchpoint is a personal tennis match journal designed to record, analyze, and visualize a player's tennis career over time.

The application allows the player to record every competitive or practice match, including tournament information, opponent/player information, set-by-set scores, and detailed performance statistics.

The home dashboard provides an immediate overview of the player's career, including:

- Complete match history
- Win/loss record
- Win percentage
- Recent matches
- Match results
- Performance statistics
- Career statistics
- Best performances
- Tournament and round information

The overall experience should resemble a professional ATP tennis statistics platform, but centered around the user's own tennis career.

The application should prioritize **clarity, statistics, historical records, and a professional sports aesthetic**.

---

# 2. Product Goals

### Primary Goals

1. Create a permanent digital journal of the player's tennis career.
2. Make recording a new match quick and straightforward.
3. Provide an immediate overview of career performance.
4. Track detailed statistics for every match.
5. Make historical matches easy to browse and review.
6. Highlight wins, losses, and statistical performances visually.
7. Provide meaningful career statistics as the number of matches grows.
8. Create an interface that feels like a professional tennis statistics platform.

### Secondary Goals

- Make the application enjoyable to use after every match.
- Allow the player to identify trends in their performance.
- Make historical matches easy to compare.
- Eventually support deeper analytics and visualizations.

---

# 3. Target User

The primary user is a tennis player who wants to maintain a long-term record of their tennis career.

The user may participate in:

- Tournaments
- League matches
- Friendly matches
- Practice matches
- Club competitions

The application should therefore not assume that every match belongs to an official ATP tournament.

---

# 4. Core User Experience

The main workflow should be:

```text
Play Match
    ↓
Open Matchpoint
    ↓
Add Match
    ↓
Enter Tournament + Round
    ↓
Enter Players
    ↓
Enter Sets + Scores
    ↓
Enter Match Statistics
    ↓
Save Match
    ↓
Career Statistics Automatically Update
    ↓
Match Appears in History
```

Adding a match should require minimal navigation.

The application should automatically derive values wherever possible rather than requiring the user to manually enter calculated information.

For example:

- Match winner should be calculated from set scores.
- Win/loss status should be calculated.
- Win percentage should be calculated.
- Best statistics should be calculated from historical matches.
- Total matches should be calculated.
- Career record should be calculated.

---

# 5. Technology Requirements

## Frontend

- Next.js
- React
- TypeScript
- App Router
- Server Components where appropriate
- Client Components only where interactivity is required

## UI

- shadcn/ui
- Radix UI primitives
- Tailwind CSS
- Lucide icons

The application should use shadcn/ui components wherever an appropriate component exists rather than creating unnecessary custom components.

Recommended components include:

- Button
- Card
- Dialog
- Sheet
- Dropdown Menu
- Select
- Input
- Label
- Badge
- Table
- Tabs
- Progress
- Tooltip
- Separator
- Avatar
- Alert Dialog
- Calendar / Date Picker

---

# 6. Visual Design System

The visual identity should closely resemble a professional ATP-style tennis website.

The design should feel:

- Professional
- Athletic
- Premium
- Statistical
- Modern
- Clean
- Information-dense without feeling cluttered

Avoid a generic SaaS appearance.

The interface should visually communicate **professional tennis**.

---

## 6.1 Color Palette

### Primary Colors

| Name            | Hex       | Usage                             |
| --------------- | --------- | --------------------------------- |
| ATP Navy        | `#001E3C` | Main background, headers          |
| ATP Dark Blue   | `#003366` | Secondary backgrounds, navigation |
| ATP Medium Blue | `#0052A3` | Borders, dividers                 |
| ATP Light Blue  | `#0077CC` | Links, accents, hover states      |

### Neutral Colors

| Name        | Hex       | Usage                      |
| ----------- | --------- | -------------------------- |
| Pure White  | `#FFFFFF` | Cards, text on dark        |
| Off White   | `#F5F7FA` | Main light page background |
| Light Gray  | `#E8EBEF` | Borders, dividers          |
| Medium Gray | `#9AA3AB` | Secondary text             |
| Dark Gray   | `#4A5568` | Body text                  |
| Charcoal    | `#2D3748` | Headings                   |

### Accent Colors

| Name             | Hex       | Usage                                   |
| ---------------- | --------- | --------------------------------------- |
| Tennis Ball      | `#CCFF00` | Primary CTA, wins, important highlights |
| Tennis Ball Dark | `#A3CC00` | Hover states                            |
| Clay Court       | `#D4763A` | Losses, warnings                        |
| Grass Green      | `#4CAF50` | Positive statistics                     |
| Hard Court       | `#FF6B35` | Alerts / important actions              |

### Semantic Colors

| State             | Color     |
| ----------------- | --------- |
| Win               | `#4CAF50` |
| Loss              | `#E53935` |
| Draw / Incomplete | `#FFB300` |

---

# 7. Typography

## Primary Font

```text
Inter
-apple-system
BlinkMacSystemFont
"Segoe UI"
Roboto
sans-serif
```

## Statistics Font

```text
"JetBrains Mono"
"Fira Code"
monospace
```

Use the monospace font for:

- Scores
- Rankings
- Match statistics
- Win/loss records
- Percentages
- Numerical indicators

This should reinforce the feeling of a professional statistics platform.

---

# 8. Application Layout

The application should use a responsive dashboard layout.

## Desktop

```text
┌──────────────────────────────────────────────────────────────┐
│ MATCHPOINT                                                   │
├───────────────┬──────────────────────────────────────────────┤
│               │                                              │
│  Dashboard    │                                              │
│               │              Main Content                    │
│  Matches      │                                              │
│               │                                              │
│  Statistics   │                                              │
│               │                                              │
│  Tournaments  │                                              │
│               │                                              │
│  Settings     │                                              │
│               │                                              │
└───────────────┴──────────────────────────────────────────────┘
```

A collapsible sidebar should be used on desktop.

On mobile, the sidebar should become a mobile navigation drawer/sheet.

---

# 9. Navigation

The navigation should contain the Matchpoint branding.

## Logo

The logo should be tennis-inspired but minimal and professional.

Brand:

**MATCHPOINT**

Possible visual treatment:

```text
● MATCHPOINT
```

or a custom tennis-ball-inspired logo.

The logo should use the ATP Navy / Tennis Ball color combination.

---

## Navigation Items

### Dashboard

The main career overview.

### Matches

Complete match history.

### Statistics

Detailed career statistics and performance analytics.

### Tournaments

Tournament history and tournament-specific performance.

### Add Match

Primary action for recording a new match.

### Settings

Application preferences and player information.

---

# 10. Dashboard / Home Page

The dashboard is the most important page.

It should provide a quick overview of the player's entire career.

---

## 10.1 Career Record Hero

At the top of the dashboard, display a large career summary.

Example:

```text
                    CAREER RECORD

                 ┌───────────────┐
                 │               │
                 │      68%      │
                 │               │
                 │   WIN RATE    │
                 │               │
                 └───────────────┘

                 34 W  —  16 L
```

The win percentage should be represented by a circular progress/ring component.

### Ring Requirements

The ring should:

- Display win percentage.
- Use the Tennis Ball accent for the positive portion.
- Use a subtle dark/light background for the remaining portion.
- Animate when the dashboard loads.
- Display the percentage in the center.
- Remain readable at all screen sizes.

Under the ring:

```text
34 W — 16 L
50 Matches
```

The record should update automatically whenever a match is added, edited, or deleted.

---

# 11. Dashboard Statistics Cards

Below the career record, show high-level statistics.

Recommended cards:

```text
MATCHES
50

WINS
34

LOSSES
16

WIN RATE
68%

SETS WON
82

SETS LOST
47
```

Additional statistics can be added later.

Each card should use a consistent shadcn Card design.

---

# 12. Recent Matches

The dashboard should contain a "Recent Matches" section.

Display the latest matches in reverse chronological order.

Example:

| Date   | Tournament        | Round | Opponent | Score         | Result |
| ------ | ----------------- | ----- | -------- | ------------- | ------ |
| Aug 24 | Patras Open       | SF    | Player A | 6-4, 6-3      | W      |
| Aug 18 | Summer Cup        | QF    | Player B | 4-6, 6-2, 6-4 | W      |
| Aug 10 | Club Championship | R16   | Player C | 3-6, 4-6      | L      |

The result should be visually obvious.

### Win

Use:

- Green indicator
- Green badge
- Tennis Ball accent where appropriate

### Loss

Use:

- Red indicator
- Red badge

The score should use the monospace font.

Clicking a match should open the complete match details.

---

# 13. Match History

The Matches page should provide the complete career match history.

The table should contain:

- Date
- Tournament
- Round
- Opponent
- Score
- Result
- Aces
- Double Faults
- Winners
- Unforced Errors

The table should support:

- Sorting
- Filtering
- Search
- Pagination or infinite scrolling
- Result filtering
- Tournament filtering
- Date filtering

Possible filters:

```text
All
Wins
Losses
Tournament
Year
Surface
```

Surface can be introduced as a future field.

---

# 14. Add Match

Adding a match should be one of the most important interactions in the application.

The user should be able to access it through:

- Sidebar
- Dashboard CTA
- Keyboard shortcut in the future

Primary button:

**+ Add Match**

---

# 15. Add Match Form

The form should be divided into logical sections.

## Section 1 — Match Information

Fields:

### Tournament

Text input or searchable select.

Example:

```text
Tournament
[ Patras Open             ]
```

### Round

Select:

```text
First Round
Round of 32
Round of 16
Quarterfinal
Semifinal
Final
Other
```

The system should allow custom round values.

### Match Date

Date picker.

Default to today's date.

---

# 16. Players

The user should specify the players.

For a singles match:

```text
Player 1
[ My Name ]

Player 2
[ Opponent Name ]
```

The system should identify which player is the user.

The current player should be configurable in Settings.

The application should not hardcode the user's name.

---

# 17. Sets and Scores

The user must be able to enter the number of sets and score for every set.

Example:

```text
SET 1

You       [ 6 ]
Opponent  [ 4 ]


SET 2

You       [ 3 ]
Opponent  [ 6 ]


SET 3

You       [ 7 ]
Opponent  [ 5 ]
```

The interface should dynamically add/remove sets.

The application should support:

- Best of 1
- Best of 3
- Best of 5

The system should validate set scores.

For example, impossible scores should not be accepted.

The match winner should be calculated automatically.

The user should not manually select the winner.

---

# 18. Match Statistics

The match entry form should contain a statistics section.

Required statistics:

### Aces

```text
You       [ 8 ]
Opponent  [ 3 ]
```

### Double Faults

```text
You       [ 2 ]
Opponent  [ 5 ]
```

### Winners

```text
You       [ 31 ]
Opponent  [ 18 ]
```

### Unforced Errors

```text
You       [ 19 ]
Opponent  [ 27 ]
```

All values should be non-negative integers.

---

# 19. Match Result Logic

The application should automatically determine the winner based on the set scores.

Example:

```text
6-4
3-6
7-5
```

The system determines:

```text
Winner: You
Result: WIN
```

The match should be stored with a derived result.

Possible states:

```text
WIN
LOSS
INCOMPLETE
```

A draw should generally not occur in standard tennis, but the system should support an incomplete state for matches that were abandoned or not completed.

---

# 20. Match Detail Page

Clicking a match from history should open a detailed match page.

Example structure:

```text
PATRA OPEN
SEMIFINAL

August 24, 2026

YOU                         OPPONENT
Stefanos                    Player A

        WIN
       6-4 6-3

──────────────────────────────

MATCH STATISTICS

                 YOU   OPPONENT
Aces              8       3
Double Faults     2       5
Winners          31      18
Unforced Errors  19      27
```

---

# 21. Statistical Highlighting

The winner of the match must be highlighted prominently.

Additionally, the best performance in every statistical field should be highlighted.

For example:

```text
                 YOU     OPPONENT

Aces              8   🟢     3

Double Faults     2   🟢     5

Winners          31   🟢    18

Unforced Errors  19         27
```

For statistics where **higher is better**:

- Aces
- Winners

The higher value should be highlighted.

For statistics where **lower is better**:

- Double Faults
- Unforced Errors

The lower value should be highlighted.

The UI should make this distinction clear without relying exclusively on color.

---

# 22. Career Statistics

The Statistics page should provide a deeper overview of the player's career.

Initial statistics should include:

### Match Statistics

- Total matches
- Wins
- Losses
- Win percentage
- Sets won
- Sets lost
- Set win percentage

### Performance Statistics

- Total aces
- Average aces per match
- Total double faults
- Average double faults per match
- Total winners
- Average winners per match
- Total unforced errors
- Average unforced errors per match

---

# 23. Best Performance

The Statistics page should identify career bests.

Examples:

```text
CAREER BEST

Most Aces
14

Most Winners
48

Fewest Double Faults
0

Fewest Unforced Errors
7

Best Win Percentage
100%
```

These values should be calculated from the stored match history.

---

# 24. Tournament History

The Tournaments page should group matches by tournament.

Example:

```text
PATRA OPEN

2026

Matches       4
Wins          3
Losses        1
Win Rate      75%

R1     W
QF     W
SF     W
F      L
```

Each tournament should have a dedicated detail view.

Future tournament statistics could include:

- Matches played
- Wins
- Losses
- Win percentage
- Best round reached
- Sets won/lost
- Average statistics

---

# 25. Search and Filtering

The user should be able to search their career history.

Search should support:

- Opponent name
- Tournament name

Filters should support:

- Win/loss
- Tournament
- Round
- Date/year

Example:

```text
Search matches...
[________________________]

Result:
[ All ▼ ]

Tournament:
[ All ▼ ]

Year:
[ 2026 ▼ ]
```

---

# 26. Responsive Design

The application must be fully responsive.

## Desktop

Use:

- Persistent sidebar
- Wide statistics tables
- Multi-column dashboard
- Large career ring

## Tablet

Use:

- Collapsible sidebar
- Responsive cards
- Horizontal scrolling tables where necessary

## Mobile

Use:

- Mobile navigation drawer
- Stacked cards
- Simplified tables
- Match cards instead of wide tables where appropriate
- Full-width Add Match form

The Add Match experience should remain easy to use on a phone immediately after playing a match.

---

# 27. Component Architecture

Suggested component structure:

```text
components/
├── layout/
│   ├── Sidebar
│   ├── MobileNav
│   ├── Navbar
│   └── PageHeader
│
├── dashboard/
│   ├── CareerRecord
│   ├── StatCard
│   ├── RecentMatches
│   └── PerformanceOverview
│
├── matches/
│   ├── MatchTable
│   ├── MatchCard
│   ├── MatchResultBadge
│   ├── MatchScore
│   ├── MatchStats
│   └── MatchFilters
│
├── match-form/
│   ├── MatchForm
│   ├── TournamentField
│   ├── PlayerSelector
│   ├── SetScoreInput
│   └── MatchStatisticsForm
│
├── tournaments/
│   ├── TournamentCard
│   └── TournamentStats
│
└── statistics/
    ├── CareerStats
    ├── PerformanceStats
    └── CareerBests
```

---

# 28. Suggested Routes

Using the Next.js App Router:

```text
/
├── Dashboard
│
├── matches
│   ├── /matches
│   └── /matches/[id]
│
├── matches/new
│
├── statistics
│
├── tournaments
│   └── /tournaments/[id]
│
└── settings
```

---

# 29. Data Model

The core entity should be a `Match`.

Conceptually:

```text
Match
├── id
├── date
├── tournament
├── round
├── player
├── opponent
├── numberOfSets
├── sets
│   ├── playerScore
│   └── opponentScore
├── statistics
│   ├── playerAces
│   ├── opponentAces
│   ├── playerDoubleFaults
│   ├── opponentDoubleFaults
│   ├── playerWinners
│   ├── opponentWinners
│   ├── playerUnforcedErrors
│   └── opponentUnforcedErrors
├── winner
└── result
```

The winner and result should preferably be derived rather than manually entered.

---

# 30. Data Validation

The application should prevent invalid match records.

Examples:

- Scores must be valid tennis scores.
- Statistics must be non-negative integers.
- A match must have two players.
- A tournament must be specified.
- A round must be specified.
- At least one set must exist.
- The match cannot have two winners.
- A completed match must have a valid winner.

Validation should occur both client-side and server-side.

---

# 31. Persistence

The application should use persistent storage rather than relying exclusively on browser state.

The architecture should make it possible to introduce a database without rewriting the UI.

Recommended approach:

```text
Next.js
    ↓
Server Actions / Route Handlers
    ↓
Database
```

The database layer should be isolated from UI components.

---

# 32. Dashboard Calculations

The dashboard should calculate statistics dynamically from stored matches.

For example:

```text
Total Matches = Wins + Losses

Win Percentage =
Wins / Total Completed Matches × 100
```

Set statistics:

```text
Sets Won
Sets Lost

Set Win Percentage =
Sets Won / (Sets Won + Sets Lost) × 100
```

Average statistics:

```text
Average Aces =
Total Aces / Completed Matches
```

All displayed statistics should update automatically after creating, editing, or deleting a match.

---

# 33. Editing and Deleting Matches

Every match should be editable.

The match detail page should provide:

```text
Edit Match
Delete Match
```

Delete should use a Radix/shadcn Alert Dialog.

Example:

```text
Delete Match?

This action cannot be undone.

[Cancel] [Delete Match]
```

After modification, all career statistics should be recalculated.

---

# 34. Empty States

The application should have polished empty states.

For a new user:

```text
YOUR CAREER STARTS HERE

You haven't recorded any matches yet.

Start building your tennis career journal
by recording your first match.

[ + Add Match ]
```

The dashboard should not look broken when no matches exist.

The career ring should display:

```text
0%
NO MATCHES
```

rather than displaying misleading statistics.

---

# 35. Loading States

Use shadcn skeleton components for loading states.

Examples:

- Dashboard cards
- Career ring
- Match table
- Match detail
- Tournament statistics

Avoid blank screens while data is loading.

---

# 36. Error Handling

Errors should be clear and actionable.

Examples:

```text
Unable to save match.

Please check your match information and try again.
```

For database/server failures:

```text
Something went wrong.

Your match was not saved. Please try again.
```

---

# 37. Accessibility

The application must follow accessible UI practices.

Requirements:

- Semantic HTML
- Keyboard navigation
- Visible focus states
- Accessible form labels
- Accessible dialogs
- Appropriate ARIA attributes
- Sufficient contrast
- No information conveyed through color alone

Radix UI should be used for interactive primitives where appropriate because of its accessibility foundations.

---

# 38. UX Principles

The application should follow five core principles:

### 1. Fast

Adding a match should take as little time as possible.

### 2. Statistical

The application should emphasize meaningful tennis statistics.

### 3. Professional

The interface should feel like a professional tennis platform.

### 4. Historical

The player should feel like they are building a permanent record of their career.

### 5. Motivating

The statistics should make improvement and progress visible.

---

# 39. Visual Hierarchy

The dashboard should prioritize:

```text
1. Career Record
2. Win Percentage
3. Recent Matches
4. Career Statistics
5. Performance Trends
6. Tournament History
```

The most important information should be visible without scrolling on a desktop viewport.

---

# 40. ATP-Inspired Visual Language

The application should use visual concepts inspired by professional tennis websites:

- Navy headers
- Strong blue navigation
- White statistics cards
- High-contrast typography
- Large numerical statistics
- Tournament-style tables
- Compact result badges
- Tennis Ball green accents
- Monospace scores
- Strong horizontal separators
- Professional sports dashboard spacing

Do not directly copy ATP branding, logos, proprietary graphics, or copyrighted layouts.

The goal is to capture the **professional tennis aesthetic**, not reproduce another website.

---

# 41. Future Features

The initial version should focus on the core journal.

Potential future versions can add:

### Player Profile

- Name
- Profile photo
- Playing hand
- Backhand type
- Current ranking
- Career ranking
- Country

### Court Surface

Track:

- Hard
- Clay
- Grass
- Indoor

This enables surface-specific statistics.

### Head-to-Head

For each opponent:

```text
Opponent: Player A

Matches: 8
Wins: 5
Losses: 3
Win Rate: 62.5%
```

### Performance Trends

Charts showing:

- Win percentage over time
- Aces over time
- Winners over time
- Unforced errors over time
- Double faults over time

### Serve Statistics

Future match statistics:

- First serve percentage
- First serve points won
- Second serve points won
- Break points won
- Break points saved

### Match Notes

Allow free-form notes:

```text
MATCH NOTES

Good first serve today.
Struggled with backhand in second set.
Need to improve returning.
```

### Photos

Attach photos to matches or tournaments.

### Career Timeline

A chronological visual representation of the player's career.

### Export

Export career data to:

- CSV
- Excel
- PDF

### Authentication

Support multiple users and accounts.

---

# 42. MVP Scope

The first implementation should contain only the essential functionality.

## MVP Must Have

- Matchpoint branding
- Responsive sidebar/navbar
- ATP-inspired design system
- Dashboard
- Career win/loss ring
- Career statistics
- Match history
- Add Match
- Edit Match
- Delete Match
- Tournament
- Round
- Players
- Number of sets
- Set scores
- Aces
- Double faults
- Winners
- Unforced errors
- Automatic winner calculation
- Win/loss highlighting
- Best-stat highlighting
- Match detail page
- Search/filter matches
- Persistent database storage

---

# 43. MVP Should Not Include Yet

Avoid expanding the first implementation unnecessarily.

Do not initially implement:

- Advanced analytics
- Authentication
- Social features
- Rankings
- Notifications
- AI analysis
- PDF generation
- Excel export
- Surface analytics
- Advanced serve statistics
- Player comparison
- Live scoring

These should be added after the core match journal is stable.

---

# 44. Definition of Done

The MVP is complete when a user can:

1. Open Matchpoint.
2. See their current career record.
3. See their win percentage as a ring.
4. See their previous matches.
5. Click a match and inspect its details.
6. Add a new match.
7. Enter tournament information.
8. Enter tournament round.
9. Enter both players.
10. Enter the number of sets.
11. Enter every set score.
12. Enter aces for both players.
13. Enter double faults for both players.
14. Enter winners for both players.
15. Enter unforced errors for both players.
16. Save the match.
17. Have Matchpoint automatically determine the winner.
18. See the new match appear in history.
19. See the career record update automatically.
20. See the win percentage update automatically.
21. See the winner highlighted.
22. See the best statistical performances highlighted.
23. Edit the match.
24. Delete the match.
25. Have all derived statistics update correctly.

---

# 45. Product Vision

Matchpoint should eventually become more than a match database.

It should become the player's **digital tennis career**.

Every match contributes to a growing statistical history:

```text
                 MATCHPOINT

              YOUR CAREER

        ┌─────────────────────┐
        │         68%         │
        │      WIN RATE       │
        └─────────────────────┘

        34 W       16 L

──────────────────────────────────

MATCHES        TOURNAMENTS

50             12

──────────────────────────────────

         RECENT PERFORMANCE

     W     W     L     W     W

──────────────────────────────────

          CAREER BESTS

     14 ACES
     48 WINNERS
     0 DOUBLE FAULTS
```

The long-term objective is for Matchpoint to feel like a **personal ATP-style player profile and career database**, where every match adds another piece to the player's tennis history.

The application should therefore be designed from the beginning around reliable historical data, calculated statistics, extensibility, and a professional tennis-focused interface.
