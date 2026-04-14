# QuizVerse Architecture Diagram

## System Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                        QUIZVERSE FRONTEND                           │
│                         (React + TypeScript)                        │
│                                                                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐            │
│  │   AuthScreen │  │   HomePage   │  │  QuizQuestion│            │
│  │              │  │              │  │              │            │
│  │  - Register  │  │  - Dashboard │  │  - Take Quiz │            │
│  │  - Login     │  │  - Select    │  │  - Answer    │            │
│  │  - Wallet    │  │    Subject   │  │  - Submit    │            │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘            │
│         │                 │                  │                     │
│         └────────┬────────┴──────────────────┘                     │
│                  │                                                 │
│         ┌────────▼────────┐                                       │
│         │  Integration    │                                       │
│         │     Layer       │                                       │
│         │                 │                                       │
│         │ /utils/api.ts   │  ← MongoDB API calls                 │
│         │ /utils/         │  ← Smart contract                    │
│         │   smartContract │     interactions                     │
│         │ /utils/web3.ts  │  ← MetaMask wallet                   │
│         └────────┬────────┘                                       │
└──────────────────┼──────────────────────────────────────────────────┘
                   │
         ┌─────────┴─────────┐
         │                   │
         ▼                   ▼
┌─────────────────┐   ┌──────────────────┐
│  BACKEND API    │   │ SMART CONTRACT   │
│   (Express.js)  │   │   (Solidity)     │
│                 │   │                  │
│  /api/users     │   │  QVTToken.sol    │
│  /api/quizzes   │   │                  │
│  /api/leaderboard│  │  - mint()        │
│  /api/tokens    │   │  - transfer()    │
│                 │   │  - balanceOf()   │
└────────┬────────┘   └────────┬─────────┘
         │                     │
         ▼                     ▼
┌─────────────────┐   ┌──────────────────┐
│    MONGODB      │   │   BLOCKCHAIN     │
│    DATABASE     │   │                  │
│                 │   │  Polygon Mumbai  │
│  - users        │   │  or BSC Testnet  │
│  - transactions │   │                  │
│  - quiz_history │   │  QVT Tokens      │
└─────────────────┘   └──────────────────┘
```

---

## Data Flow Diagrams

### 1. User Registration Flow

```
┌──────────┐
│  User    │
│  visits  │
│   app    │
└────┬─────┘
     │
     ▼
┌────────────────────┐
│  AuthScreen.tsx    │
│                    │
│  Fill form:        │
│  - Email           │
│  - Name            │
│  - Password        │
└────────┬───────────┘
         │
         │ Submit
         ▼
┌────────────────────┐
│  /utils/api.ts     │
│                    │
│  registerUser()    │
└────────┬───────────┘
         │
         │ POST /api/users/register
         ▼
┌────────────────────┐
│  Backend API       │
│                    │
│  1. Validate       │
│  2. Hash password  │
│  3. Create user    │
│  4. Generate JWT   │
└────────┬───────────┘
         │
         ▼
┌────────────────────┐
│  MongoDB           │
│                    │
│  Insert user doc   │
└────────┬───────────┘
         │
         │ Return user + token
         ▼
┌────────────────────┐
│  Frontend          │
│                    │
│  1. Store token    │
│  2. Set user state │
│  3. Navigate home  │
└────────────────────┘
```

### 2. Quiz Completion Flow

```
┌──────────┐
│  User    │
│completes │
│  quiz    │
└────┬─────┘
     │
     ▼
┌─────────────────────────┐
│  QuizQuestion.tsx       │
│                         │
│  Calculate:             │
│  - Score: 8/10          │
│  - Tokens: 80 QVT       │
│  - Bonus: 0 (not perfect)│
└────────┬────────────────┘
         │
         ├─────────────────────────────┐
         │                             │
         │ Path A: Database            │ Path B: Blockchain
         ▼                             ▼
┌────────────────────┐        ┌────────────────────┐
│  /utils/api.ts     │        │ /utils/            │
│                    │        │   smartContract.ts │
│  saveQuizResult()  │        │                    │
└────────┬───────────┘        │  mintQVTReward()   │
         │                    └────────┬───────────┘
         │ POST                        │
         │ /api/quizzes/submit         │ eth_sendTransaction
         ▼                             ▼
┌────────────────────┐        ┌────────────────────┐
│  Backend API       │        │  Smart Contract    │
│                    │        │                    │
│  1. Verify user    │        │  1. Check wallet   │
│  2. Save result    │        │  2. Mint tokens    │
│  3. Update tokens  │        │  3. Emit event     │
│  4. Add to history │        │  4. Confirm tx     │
└────────┬───────────┘        └────────┬───────────┘
         │                             │
         ▼                             ▼
┌────────────────────┐        ┌────────────────────┐
│  MongoDB           │        │  Blockchain        │
│                    │        │                    │
│  Update:           │        │  Record:           │
│  - totalTokens     │        │  - Token mint      │
│  - quizHistory[]   │        │  - Transaction     │
└────────┬───────────┘        └────────┬───────────┘
         │                             │
         └──────────┬──────────────────┘
                    │
                    ▼
         ┌────────────────────┐
         │  QuizResults.tsx   │
         │                    │
         │  Show:             │
         │  - Score           │
         │  - Tokens earned   │
         │  - New balance     │
         │  - Celebration 🎉  │
         └────────────────────┘
```

### 3. Leaderboard Flow

```
┌──────────┐
│  User    │
│ opens    │
│ homepage │
└────┬─────┘
     │
     ▼
┌─────────────────────┐
│  HomePage.tsx       │
│                     │
│  useEffect(() => {  │
│    loadLeaderboard()│
│  })                 │
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│  /utils/api.ts      │
│                     │
│  getLeaderboard(10) │
└────────┬────────────┘
         │
         │ GET /api/leaderboard?limit=10
         ▼
┌─────────────────────┐
│  Backend API        │
│                     │
│  1. Query users     │
│  2. Sort by tokens  │
│  3. Limit 10        │
│  4. Add rankings    │
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│  MongoDB            │
│                     │
│  db.users.find()    │
│    .sort({          │
│      totalTokens:-1 │
│    })               │
│    .limit(10)       │
└────────┬────────────┘
         │
         │ Return ranked users
         ▼
┌─────────────────────┐
│  Leaderboard.tsx    │
│                     │
│  Display:           │
│  #1 Alice - 1000 QVT│
│  #2 Bob - 850 QVT   │
│  #3 Carol - 720 QVT │
│  ...                │
└─────────────────────┘
```

### 4. Wallet Connection Flow

```
┌──────────┐
│  User    │
│  clicks  │
│ "Connect"│
└────┬─────┘
     │
     ▼
┌─────────────────────┐
│  WalletDisplay.tsx  │
│                     │
│  onClick={          │
│    onConnect        │
│  }                  │
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│  /utils/web3.ts     │
│                     │
│  connectMetaMask()  │
└────────┬────────────┘
         │
         │ window.ethereum.request()
         ▼
┌─────────────────────┐
│  MetaMask Extension │
│                     │
│  Popup appears:     │
│  "Connect to app?"  │
│                     │
│  [Cancel] [Connect] │
└────────┬────────────┘
         │
         │ User clicks Connect
         ▼
┌─────────────────────┐
│  MetaMask           │
│                     │
│  Returns:           │
│  - address          │
│  - chainId          │
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│  Frontend           │
│                     │
│  1. Store wallet    │
│  2. Check balance   │
│  3. Link to user    │
│  4. Show address    │
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│  /utils/            │
│   smartContract.ts  │
│                     │
│  getQVTBalance()    │
└────────┬────────────┘
         │
         │ eth_call balanceOf()
         ▼
┌─────────────────────┐
│  Smart Contract     │
│                     │
│  Return token       │
│  balance            │
└────────┬────────────┘
         │
         │ Display balance
         ▼
┌─────────────────────┐
│  WalletDisplay.tsx  │
│                     │
│  Show:              │
│  🦊 0x1234...5678   │
│  💰 150 QVT         │
└─────────────────────┘
```

---

## Component Hierarchy

```
App.tsx (Root Component)
│
├─── AuthScreen.tsx
│    │
│    ├─── AnimatedLogo.tsx
│    ├─── Input.tsx
│    ├─── Button.tsx
│    └─── WelcomeGuide.tsx
│
├─── HomePage.tsx
│    │
│    ├─── AnimatedLogo.tsx
│    ├─── TokenDisplay.tsx
│    ├─── WalletDisplay.tsx
│    ├─── SubjectCard.tsx (x9)
│    ├─── AchievementBadge.tsx (x3)
│    ├─── Leaderboard.tsx
│    └─── ContactUs.tsx
│
├─── QuizSelection.tsx
│    │
│    ├─── QuizStart.tsx (x5)
│    └─── QuizStats.tsx
│
├─── QuizQuestion.tsx
│    │
│    ├─── Progress.tsx
│    ├─── Button.tsx
│    └─── TokenAnimation.tsx
│
└─── QuizResults.tsx
     │
     ├─── CelebrationOverlay.tsx
     ├─── Confetti.tsx
     └─── TokenAnimation.tsx
```

---

## File Structure

```
quizverse/
│
├── public/
│
├── src/
│   │
│   ├── components/
│   │   ├── AchievementBadge.tsx
│   │   ├── AnimatedLogo.tsx
│   │   ├── AuthScreen.tsx
│   │   ├── CelebrationOverlay.tsx
│   │   ├── Confetti.tsx
│   │   ├── ContactUs.tsx
│   │   ├── HomePage.tsx
│   │   ├── IntegrationExample.tsx  ← Demo component
│   │   ├── Leaderboard.tsx
│   │   ├── QuizQuestion.tsx
│   │   ├── QuizResults.tsx
│   │   ├── QuizSelection.tsx
│   │   ├── QuizStart.tsx
│   │   ├── QuizStats.tsx
│   │   ├── SubjectCard.tsx
│   │   ├── TokenAnimation.tsx
│   │   ├── TokenDisplay.tsx
│   │   ├── WalletDisplay.tsx
│   │   ├── WelcomeGuide.tsx
│   │   └── ui/ (shadcn components)
│   │
│   ├── data/
│   │   └── quizData.ts
│   │
│   ├── utils/
│   │   ├── api.ts              ← MongoDB API integration
│   │   ├── smartContract.ts    ← Blockchain integration
│   │   ├── web3.ts             ← MetaMask utilities
│   │   └── soundEffects.ts
│   │
│   ├── styles/
│   │   └── globals.css
│   │
│   └── App.tsx
│
├── .env.example               ← Environment template
├── .env                       ← Your config (gitignored)
│
├── BACKEND_SETUP_GUIDE.md     ← Complete setup guide
├── INTEGRATION_QUICK_START.md ← Quick start guide
├── INTEGRATION_README.md      ← Main integration docs
├── DEPLOYMENT_CHECKLIST.md    ← Deployment tracker
├── INTEGRATION_SUMMARY.md     ← Overview document
└── ARCHITECTURE_DIAGRAM.md    ← This file
```

---

## Technology Stack

```
┌─────────────────────────────────────────────────────────┐
│                    FRONTEND STACK                       │
│                                                         │
│  React 18        ← UI Framework                         │
│  TypeScript      ← Type Safety                          │
│  Tailwind CSS    ← Styling                              │
│  Motion          ← Animations                           │
│  Lucide React    ← Icons                                │
│  Sonner          ← Toast Notifications                  │
│  Shadcn/ui       ← UI Components                        │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                    BACKEND STACK                        │
│                                                         │
│  Node.js         ← Runtime                              │
│  Express.js      ← Web Framework                        │
│  MongoDB         ← Database                             │
│  Mongoose        ← ODM                                  │
│  bcrypt          ← Password Hashing                     │
│  jsonwebtoken    ← Authentication                       │
│  cors            ← Cross-Origin                         │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                  BLOCKCHAIN STACK                       │
│                                                         │
│  Solidity        ← Smart Contract Language              │
│  Hardhat         ← Development Environment              │
│  OpenZeppelin    ← Contract Libraries                   │
│  Ethers.js       ← Blockchain Interaction               │
│  MetaMask        ← Wallet Provider                      │
│  Polygon/BSC     ← Blockchain Network                   │
└─────────────────────────────────────────────────────────┘
```

---

## API Endpoints Map

```
Backend API (Express.js)
│
├── /api/health
│   └── GET    → Health check
│
├── /api/users
│   ├── POST   /register → Register new user
│   ├── POST   /login → Login user
│   ├── GET    /:userId → Get user profile
│   └── PATCH  /:userId → Update user profile
│
├── /api/quizzes
│   ├── POST   /submit → Submit quiz result
│   └── GET    /history/:userId → Get quiz history
│
├── /api/leaderboard
│   ├── GET    / → Get top users
│   └── GET    /rank/:userId → Get user rank
│
├── /api/tokens
│   ├── POST   /update → Update token balance
│   └── GET    /history/:userId → Get token history
│
└── /api/achievements
    ├── POST   /unlock → Unlock achievement
    └── GET    /:userId → Get user achievements
```

---

## Smart Contract Functions

```
QVTToken.sol (ERC-20 Token)
│
├── Standard ERC-20 Functions
│   ├── name() → "QuizVerse Token"
│   ├── symbol() → "QVT"
│   ├── decimals() → 18
│   ├── totalSupply() → Total tokens minted
│   ├── balanceOf(address) → Get balance
│   └── transfer(to, amount) → Transfer tokens
│
├── Custom Quiz Functions
│   ├── rewardQuizCompletion(user, amount, quizId)
│   │   → Mint tokens for quiz completion
│   │
│   ├── giveBonusReward(user, amount, reason)
│   │   → Give bonus tokens
│   │
│   ├── getUserRewards(user)
│   │   → Get total rewards earned
│   │
│   └── hasCompletedQuiz(user, quizId)
│       → Check if quiz completed
│
└── Owner Functions
    ├── mint(to, amount) → Mint new tokens
    └── burn(amount) → Burn tokens
```

---

## Database Schema

```
MongoDB Database: quizverse
│
├── Collection: users
│   │
│   └── Document Structure:
│       {
│         _id: ObjectId,
│         email: String (unique),
│         name: String,
│         password: String (hashed),
│         totalTokens: Number,
│         walletAddress: String,
│         achievements: [String],
│         quizHistory: [
│           {
│             quizId: String,
│             subject: String,
│             score: Number,
│             totalQuestions: Number,
│             tokensEarned: Number,
│             completedAt: Date
│           }
│         ],
│         createdAt: Date,
│         updatedAt: Date
│       }
│
└── Collection: transactions
    │
    └── Document Structure:
        {
          _id: ObjectId,
          userId: ObjectId (ref: users),
          type: String (earn|transfer|bonus),
          amount: Number,
          description: String,
          txHash: String,
          createdAt: Date
        }
```

---

## Security Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    SECURITY LAYERS                      │
│                                                         │
│  Layer 1: Frontend                                      │
│  ├─ Input validation                                    │
│  ├─ XSS prevention                                      │
│  └─ HTTPS only                                          │
│                                                         │
│  Layer 2: Network                                       │
│  ├─ CORS configured                                     │
│  ├─ Rate limiting                                       │
│  └─ API authentication                                  │
│                                                         │
│  Layer 3: Backend                                       │
│  ├─ JWT token validation                                │
│  ├─ Password hashing (bcrypt)                           │
│  ├─ Input sanitization                                  │
│  └─ SQL injection prevention                            │
│                                                         │
│  Layer 4: Database                                      │
│  ├─ IP whitelisting                                     │
│  ├─ Encrypted connections                               │
│  └─ Regular backups                                     │
│                                                         │
│  Layer 5: Blockchain                                    │
│  ├─ Smart contract audited                              │
│  ├─ Private key security                                │
│  └─ Transaction verification                            │
└─────────────────────────────────────────────────────────┘
```

---

## Deployment Architecture

```
┌─────────────────────────────────────────────────────────┐
│                  PRODUCTION SETUP                       │
│                                                         │
│  Frontend (Vercel)                                      │
│  ├─ Static files served via CDN                         │
│  ├─ Automatic HTTPS                                     │
│  ├─ Environment variables configured                    │
│  └─ Connected to backend API                            │
│      │                                                  │
│      │ HTTPS                                            │
│      ▼                                                  │
│  Backend (Railway/Render)                               │
│  ├─ Node.js server running                              │
│  ├─ Load balanced                                       │
│  ├─ Auto-scaling enabled                                │
│  └─ Connected to MongoDB                                │
│      │                                                  │
│      │ Encrypted Connection                             │
│      ▼                                                  │
│  Database (MongoDB Atlas)                               │
│  ├─ Replicated across regions                           │
│  ├─ Automatic backups                                   │
│  ├─ Monitoring enabled                                  │
│  └─ IP whitelisted                                      │
│                                                         │
│  Blockchain (Polygon/BSC)                               │
│  ├─ Smart contract deployed                             │
│  ├─ Verified on explorer                                │
│  └─ Connected via RPC                                   │
└─────────────────────────────────────────────────────────┘
```

---

**Created by Akanksha & Purvai**

For questions, refer to:
- `/BACKEND_SETUP_GUIDE.md` - Complete setup instructions
- `/INTEGRATION_README.md` - Integration documentation
- `/INTEGRATION_SUMMARY.md` - Quick overview

🚀 Happy Building!
