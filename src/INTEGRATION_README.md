# 🔗 QuizVerse Backend Integration

## Overview

Your QuizVerse frontend now has complete integration support for:
- ✅ **MongoDB Backend API** - User management, quiz results, leaderboards
- ✅ **Solidity Smart Contracts** - QVT token minting and blockchain transactions
- ✅ **MetaMask Wallet** - Wallet connection and Web3 interactions

All the code is ready and waiting for your backend to be deployed!

---

## 📁 What's Been Added

### New Files Created

1. **`/utils/api.ts`** - MongoDB backend API integration
   - Complete API client with all endpoints
   - User authentication (register, login)
   - Quiz result submission
   - Leaderboard fetching
   - Token management
   - Error handling and toast notifications

2. **`/utils/smartContract.ts`** - Solidity smart contract integration
   - QVT token contract ABI
   - Token minting functions
   - Balance checking
   - Transaction handling
   - Network switching
   - Contract verification

3. **`/BACKEND_SETUP_GUIDE.md`** - Complete backend setup documentation
   - MongoDB database setup
   - Node.js/Express backend code
   - Database models and schemas
   - API routes and endpoints
   - Smart contract Solidity code
   - Deployment instructions
   - Testing procedures

4. **`/INTEGRATION_QUICK_START.md`** - Quick start guide
   - 15-minute setup instructions
   - Code examples
   - Integration flow diagrams
   - Troubleshooting guide
   - Testing procedures

5. **`/.env.example`** - Environment variables template
   - All required configuration variables
   - Network settings
   - Contract addresses

6. **`/components/IntegrationExample.tsx`** - Demo component
   - Shows all integration features
   - Live connection status
   - Test all functions
   - Code examples

---

## 🚀 Quick Start

### Step 1: Set Up Environment (2 minutes)

Copy the example environment file:
```bash
cp .env.example .env
```

Edit `.env` and add your configuration:
```env
REACT_APP_API_URL=https://your-backend.railway.app/api
REACT_APP_CONTRACT_ADDRESS=0xYourContractAddress
REACT_APP_CHAIN_ID=80001
```

### Step 2: Deploy Backend (30-60 minutes)

Follow the complete guide in `BACKEND_SETUP_GUIDE.md`:

1. Create MongoDB database
2. Set up Node.js backend
3. Deploy to Railway/Render/Heroku
4. Test API endpoints

### Step 3: Deploy Smart Contract (15-30 minutes)

1. Set up Hardhat development environment
2. Deploy QVT token contract to testnet
3. Verify contract on blockchain explorer
4. Copy contract address to `.env`

### Step 4: Test Integration (5 minutes)

Use the demo page to test everything:
```typescript
// In your App.tsx, temporarily add:
import { IntegrationExample } from './components/IntegrationExample';

// Replace the current return with:
return <IntegrationExample />;
```

Visit your app and click all the test buttons to verify:
- Backend connection ✅
- Smart contract connection ✅
- User registration ✅
- Quiz submission ✅
- Token minting ✅

---

## 📊 Integration Architecture

```
┌─────────────────┐
│   Frontend      │
│   (React)       │
└────────┬────────┘
         │
         ├─────────────────────┐
         │                     │
         ▼                     ▼
┌─────────────────┐   ┌──────────────────┐
│  MongoDB API    │   │  Smart Contract  │
│  (Express)      │   │  (Solidity)      │
└────────┬────────┘   └────────┬─────────┘
         │                     │
         ▼                     ▼
┌─────────────────┐   ┌──────────────────┐
│   MongoDB       │   │   Blockchain     │
│   Database      │   │   (Polygon/BSC)  │
└─────────────────┘   └──────────────────┘
```

### Data Flow

**User Registration:**
```
User Input → Frontend → MongoDB API → Database
```

**Quiz Completion:**
```
User Completes Quiz → Frontend
                        ├─→ MongoDB API → Save Result
                        └─→ Smart Contract → Mint Tokens
```

**Leaderboard:**
```
Frontend → MongoDB API → Query Database → Return Rankings
```

---

## 🔧 Using the Integration in Your App

### Example 1: Replace Auth with Real Backend

**Before (Mock):**
```typescript
const handleLogin = (email: string, name: string) => {
  setUserEmail(email);
  setUserName(name);
  setIsAuthenticated(true);
};
```

**After (Real Backend):**
```typescript
import { loginUser } from './utils/api';

const handleLogin = async (email: string, password: string) => {
  const response = await loginUser(email, password);
  if (response.success && response.data) {
    setUserEmail(response.data.user.email);
    setUserName(response.data.user.name);
    setUserId(response.data.user._id);
    setTotalTokens(response.data.user.totalTokens);
    setIsAuthenticated(true);
  }
};
```

### Example 2: Save Quiz Results

**Add to your quiz completion handler:**
```typescript
import { saveQuizResult } from './utils/api';
import { mintQVTReward } from './utils/smartContract';

const handleQuizComplete = async () => {
  const tokensEarned = score * 10 + (isPerfectScore ? 100 : 0);
  
  // Save to database
  const response = await saveQuizResult(userId, {
    quizId: `${subject}-${quizId}`,
    subject: subject,
    score: score,
    totalQuestions: questions.length,
    tokensEarned: tokensEarned
  });
  
  if (response.success) {
    setTotalTokens(response.data?.totalTokens || 0);
  }
  
  // Mint blockchain tokens if wallet connected
  if (walletAddress) {
    await mintQVTReward(
      walletAddress,
      tokensEarned,
      `${subject}-${quizId}`
    );
  }
};
```

### Example 3: Load Real Leaderboard

**Update your Leaderboard component:**
```typescript
import { getLeaderboard } from '../utils/api';
import { useEffect, useState } from 'react';

export function Leaderboard() {
  const [leaders, setLeaders] = useState([]);
  
  useEffect(() => {
    const loadLeaderboard = async () => {
      const response = await getLeaderboard(10);
      if (response.success && response.data) {
        setLeaders(response.data);
      }
    };
    loadLeaderboard();
  }, []);
  
  return (
    <div>
      {leaders.map(leader => (
        <div key={leader._id}>
          {leader.rank}. {leader.name} - {leader.totalTokens} QVT
        </div>
      ))}
    </div>
  );
}
```

---

## 🔐 Environment Variables

### Required Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `REACT_APP_API_URL` | Backend API base URL | `https://api.quizverse.com/api` |
| `REACT_APP_CONTRACT_ADDRESS` | QVT token contract address | `0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb` |
| `REACT_APP_CHAIN_ID` | Blockchain network ID | `80001` (Mumbai) |

### Network Chain IDs

- **Polygon Mumbai (Testnet)**: 80001 ⭐ Recommended for testing
- **Polygon Mainnet**: 137
- **BSC Testnet**: 97
- **BSC Mainnet**: 56
- **Ethereum Sepolia**: 11155111

---

## 🧪 Testing Guide

### Test Backend API

**1. Health Check:**
```bash
curl https://your-backend-url/api/health
```
Expected: `{"status":"ok"}`

**2. Register User:**
```bash
curl -X POST https://your-backend-url/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "name": "Test User",
    "password": "password123"
  }'
```

**3. Login:**
```bash
curl -X POST https://your-backend-url/api/users/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Test Smart Contract

**1. Verify Contract Exists:**
```typescript
import { verifyContract, getContractAddress } from './utils/smartContract';

const testContract = async () => {
  console.log('Contract Address:', getContractAddress());
  const exists = await verifyContract();
  console.log('Contract exists:', exists);
};
```

**2. Check Token Balance:**
```typescript
import { getQVTBalance } from './utils/smartContract';

const checkBalance = async (address: string) => {
  const balance = await getQVTBalance(address);
  console.log('Balance:', balance, 'QVT');
};
```

**3. Test Minting (Owner Only):**
```typescript
import { mintQVTReward } from './utils/smartContract';

const testMint = async () => {
  const success = await mintQVTReward(
    '0xYourWalletAddress',
    10,
    'test-quiz-001'
  );
  console.log('Mint success:', success);
};
```

---

## 📱 Frontend Updates Needed

### 1. Update App.tsx

Add user ID tracking and real authentication:

```typescript
const [userId, setUserId] = useState<string>('');

const handleLogin = async (email: string, password: string) => {
  const response = await loginUser(email, password);
  if (response.success && response.data) {
    setUserId(response.data.user._id);
    setUserName(response.data.user.name);
    setTotalTokens(response.data.user.totalTokens);
    setIsAuthenticated(true);
    setAppState("home");
  }
};
```

### 2. Update QuizResults Component

Save results when quiz completes:

```typescript
import { saveQuizResult } from '../utils/api';

// Inside QuizResults component
useEffect(() => {
  const saveResult = async () => {
    if (userId) {
      await saveQuizResult(userId, {
        quizId: quizId,
        subject: subject,
        score: score,
        totalQuestions: totalQuestions,
        tokensEarned: tokensEarned
      });
    }
  };
  saveResult();
}, []);
```

### 3. Update Leaderboard Component

Fetch real data from backend:

```typescript
import { getLeaderboard } from '../utils/api';

useEffect(() => {
  const loadData = async () => {
    const response = await getLeaderboard(10);
    if (response.success && response.data) {
      setLeaderboardData(response.data);
    }
  };
  loadData();
}, []);
```

---

## 🐛 Common Issues & Solutions

### Issue: "Network Error" when calling API
**Solution:** 
- Check backend is running
- Verify `REACT_APP_API_URL` in `.env`
- Check CORS settings in backend

### Issue: "MetaMask not found"
**Solution:** 
- User needs MetaMask extension installed
- Direct them to: https://metamask.io/download/

### Issue: "Wrong network" when minting tokens
**Solution:**
```typescript
import { switchToCorrectNetwork } from './utils/smartContract';
await switchToCorrectNetwork();
```

### Issue: "Transaction failed"
**Solution:**
- User needs testnet tokens (gas fees)
- Get from faucet: https://faucet.polygon.technology/
- Check user is on correct network

### Issue: Contract functions not working
**Solution:**
- Verify contract is deployed: `npx hardhat verify --network mumbai <address>`
- Check contract address in `.env`
- Ensure ABI matches deployed contract

---

## 📊 API Endpoints Reference

Your backend should implement these endpoints:

### User Endpoints
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users/:userId` - Get user profile
- `PATCH /api/users/:userId` - Update user profile

### Quiz Endpoints
- `POST /api/quizzes/submit` - Submit quiz result
- `GET /api/quizzes/history/:userId` - Get user's quiz history

### Leaderboard Endpoints
- `GET /api/leaderboard` - Get top users
- `GET /api/leaderboard/rank/:userId` - Get user's rank

### Token Endpoints
- `POST /api/tokens/update` - Update token balance
- `GET /api/tokens/history/:userId` - Get token transaction history

### System Endpoints
- `GET /api/health` - Health check

---

## 🎯 Next Steps

### Before Launch

- [ ] Deploy MongoDB backend
- [ ] Deploy smart contract to testnet
- [ ] Update all environment variables
- [ ] Test all integration points
- [ ] Add error boundaries
- [ ] Add loading states
- [ ] Test on multiple devices
- [ ] Verify MetaMask integration
- [ ] Test network switching
- [ ] Check mobile responsiveness

### After Launch

- [ ] Monitor API usage
- [ ] Track blockchain transactions
- [ ] Collect user feedback
- [ ] Optimize gas costs
- [ ] Add analytics
- [ ] Implement caching
- [ ] Add rate limiting
- [ ] Scale infrastructure

---

## 💡 Pro Tips

1. **Use Testnet First**: Always test on Mumbai or BSC testnet before mainnet
2. **Monitor Gas Prices**: Blockchain transactions cost real money on mainnet
3. **Handle Errors Gracefully**: Network issues are common, provide good UX
4. **Cache API Calls**: Use React Query or SWR for better performance
5. **Secure API Keys**: Never commit `.env` file to Git
6. **Add Loading States**: Show spinners during blockchain transactions
7. **Transaction Confirmations**: Wait for confirmations before updating UI
8. **Backup Plans**: Have fallback for when MetaMask isn't installed

---

## 📚 Additional Resources

### Documentation
- MongoDB: https://docs.mongodb.com/
- Hardhat: https://hardhat.org/docs
- OpenZeppelin: https://docs.openzeppelin.com/
- Polygon: https://docs.polygon.technology/
- MetaMask: https://docs.metamask.io/

### Tools
- MongoDB Compass: Database GUI
- Hardhat: Smart contract development
- Remix IDE: Online Solidity IDE
- Tenderly: Smart contract monitoring
- Etherscan/PolygonScan: Block explorer

### Testnet Faucets
- Polygon Mumbai: https://faucet.polygon.technology/
- BSC Testnet: https://testnet.binance.org/faucet-smart
- Ethereum Sepolia: https://sepoliafaucet.com/

---

## 🤝 Support

Need help? Contact the creators:

**Akanksha**
- Email: 3022411004@despu.edu.in
- LinkedIn: https://www.linkedin.com/in/akanksha-p-844672324

**Purvai**
- Email: 3022411005@despu.edu.in
- LinkedIn: https://www.linkedin.com/in/purvai-naik-32a071333

---

## ⚠️ Important Notes

1. **Never share private keys** - Keep them secure
2. **Test thoroughly** - Always test on testnet first
3. **Monitor costs** - Blockchain transactions have gas fees
4. **Backup data** - Regular database backups are essential
5. **Security first** - Implement proper authentication and authorization
6. **Rate limiting** - Protect your API from abuse
7. **Error logging** - Monitor errors in production
8. **Scalability** - Plan for growth from the start

---

## 📝 License

This integration code is part of QuizVerse, created by Akanksha & Purvai.

---

**Ready to connect your backend? Start with `BACKEND_SETUP_GUIDE.md`! 🚀**
