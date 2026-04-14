# QuizVerse Integration Quick Start

This guide helps you quickly integrate your MongoDB backend and Solidity smart contract with the QuizVerse frontend.

## 🚀 Quick Setup (15 minutes)

### Step 1: Set Up Environment Variables

Create a `.env` file in your project root:

```env
# MongoDB Backend API (replace with your deployed backend URL)
REACT_APP_API_URL=https://your-backend-url.railway.app/api

# Smart Contract Configuration (replace after deployment)
REACT_APP_CONTRACT_ADDRESS=0x0000000000000000000000000000000000000000
REACT_APP_CHAIN_ID=80001

# Optional
REACT_APP_ENV=development
```

### Step 2: Install Required Dependencies

Your frontend already has all the necessary code. Just ensure these packages are installed:

```bash
npm install sonner@2.0.3
```

### Step 3: Backend Deployment Checklist

Before connecting, ensure your backend has these endpoints:

✅ `POST /api/users/register` - User registration  
✅ `POST /api/users/login` - User login  
✅ `GET /api/users/:userId` - Get user profile  
✅ `PATCH /api/users/:userId` - Update user profile  
✅ `POST /api/quizzes/submit` - Submit quiz result  
✅ `GET /api/quizzes/history/:userId` - Get quiz history  
✅ `GET /api/leaderboard` - Get leaderboard  
✅ `GET /api/leaderboard/rank/:userId` - Get user rank  
✅ `GET /api/health` - Health check  

Test your backend:
```bash
curl https://your-backend-url/api/health
```

### Step 4: Smart Contract Deployment

1. **Deploy QVT Token Contract** (see BACKEND_SETUP_GUIDE.md for full instructions)
2. **Copy the deployed contract address**
3. **Update `.env` file** with contract address
4. **Save contract ABI** (if you modified the default contract)

---

## 📝 Integration Code Examples

### Using MongoDB API in Your App

The API utilities are already created in `/utils/api.ts`. Here's how to use them:

```typescript
import { 
  loginUser, 
  saveQuizResult, 
  getLeaderboard 
} from './utils/api';

// Example: Login user
const handleLogin = async (email: string, password: string) => {
  const response = await loginUser(email, password);
  if (response.success && response.data) {
    const { user, token } = response.data;
    // Store user data in state
    setUser(user);
  }
};

// Example: Save quiz result
const handleQuizComplete = async (userId: string) => {
  const response = await saveQuizResult(userId, {
    quizId: 'math-001',
    subject: 'Mathematics',
    score: 8,
    totalQuestions: 10,
    tokensEarned: 80
  });
  
  if (response.success) {
    // Update UI with new token balance
    setTotalTokens(response.data?.totalTokens || 0);
  }
};

// Example: Fetch leaderboard
const loadLeaderboard = async () => {
  const response = await getLeaderboard(10);
  if (response.success && response.data) {
    setLeaderboardData(response.data);
  }
};
```

### Using Smart Contract Functions

The smart contract utilities are in `/utils/smartContract.ts`:

```typescript
import { 
  getQVTBalance, 
  mintQVTReward, 
  verifyContract 
} from './utils/smartContract';

// Example: Check if contract is accessible
const checkContract = async () => {
  const isValid = await verifyContract();
  if (isValid) {
    console.log('✅ Smart contract is accessible');
  } else {
    console.log('❌ Contract not found or not deployed');
  }
};

// Example: Get user's token balance from blockchain
const getWalletBalance = async (walletAddress: string) => {
  const balance = await getQVTBalance(walletAddress);
  console.log(`Wallet balance: ${balance} QVT`);
  return balance;
};

// Example: Mint tokens as reward (owner only)
const rewardUser = async (userAddress: string, tokens: number) => {
  const success = await mintQVTReward(
    userAddress, 
    tokens, 
    'quiz-science-001'
  );
  
  if (success) {
    console.log('✅ Tokens minted successfully');
  }
};
```

---

## 🔄 Complete Integration Flow

Here's how the full system works together:

### User Registration Flow
```
User → Frontend (Register) 
      → MongoDB API (POST /users/register) 
      → Database (Create User)
      → Frontend (Receive Auth Token)
```

### Quiz Completion Flow
```
User Completes Quiz
      ↓
Frontend (Calculate Score & Tokens)
      ↓
MongoDB API (POST /quizzes/submit)
      ↓
Database (Save Quiz Result + Update Tokens)
      ↓
Smart Contract (mintQVTReward) [if wallet connected]
      ↓
Blockchain (Mint Tokens to Wallet)
      ↓
Frontend (Show Success + Update Balance)
```

### Leaderboard Flow
```
Frontend (Load HomePage)
      ↓
MongoDB API (GET /leaderboard)
      ↓
Database (Query Top Users)
      ↓
Frontend (Display Rankings)
```

---

## 🔧 Modifying App.tsx for Full Integration

Update your `App.tsx` to use real APIs. Here's an example modification:

```typescript
// Add this import at the top
import { loginUser, saveQuizResult, updateTokenBalance } from './utils/api';
import { mintQVTReward, getQVTBalance } from './utils/smartContract';

// Modify the handleLogin function
const handleLogin = async (email: string, name: string, password?: string) => {
  if (password) {
    // Real login with backend
    const response = await loginUser(email, password);
    if (response.success && response.data) {
      setUserEmail(response.data.user.email);
      setUserName(response.data.user.name);
      setTotalTokens(response.data.user.totalTokens);
      setIsAuthenticated(true);
      setAppState("home");
    }
  } else {
    // Demo mode (current behavior)
    setUserEmail(email);
    setUserName(name);
    setIsAuthenticated(true);
    setAppState("home");
  }
};

// Modify quiz submission to save to backend
const handleQuizComplete = async () => {
  const tokensForQuiz = score * 10;
  const bonusTokens = score === currentQuestions.length ? 100 : 0;
  const totalTokensEarned = tokensForQuiz + bonusTokens;

  // Save to database
  const response = await saveQuizResult(userId, {
    quizId: `${currentSubject}-${currentQuizId}`,
    subject: currentSubject,
    score: score,
    totalQuestions: currentQuestions.length,
    tokensEarned: totalTokensEarned
  });

  if (response.success) {
    setTotalTokens(response.data?.totalTokens || totalTokens + totalTokensEarned);
  }

  // If wallet connected, mint blockchain tokens
  if (walletInfo?.address) {
    await mintQVTReward(
      walletInfo.address,
      totalTokensEarned,
      `${currentSubject}-${currentQuizId}`
    );
  }

  setAppState("results");
};
```

---

## 🧪 Testing Your Integration

### Test 1: Backend Connection
```typescript
import { checkApiHealth } from './utils/api';

// Add to your App.tsx useEffect
useEffect(() => {
  const testBackend = async () => {
    const isHealthy = await checkApiHealth();
    if (isHealthy) {
      console.log('✅ Backend connected');
    } else {
      console.log('❌ Backend not accessible');
    }
  };
  testBackend();
}, []);
```

### Test 2: Smart Contract Connection
```typescript
import { verifyContract, getContractAddress } from './utils/smartContract';

useEffect(() => {
  const testContract = async () => {
    const address = getContractAddress();
    console.log('Contract Address:', address);
    
    const isValid = await verifyContract();
    if (isValid) {
      console.log('✅ Smart contract accessible');
    } else {
      console.log('❌ Smart contract not found');
    }
  };
  testContract();
}, []);
```

### Test 3: Full Flow Test
```typescript
// Test complete user flow
const testFullFlow = async () => {
  // 1. Register user
  const registerResp = await registerUser(
    'test@example.com',
    'Test User',
    'password123'
  );
  
  // 2. Save quiz result
  if (registerResp.success && registerResp.data) {
    const userId = registerResp.data._id;
    const quizResp = await saveQuizResult(userId, {
      quizId: 'test-quiz',
      subject: 'Testing',
      score: 10,
      totalQuestions: 10,
      tokensEarned: 100
    });
    
    console.log('Quiz saved:', quizResp.success);
  }
  
  // 3. Fetch leaderboard
  const leaderboardResp = await getLeaderboard(10);
  console.log('Leaderboard:', leaderboardResp.data);
};
```

---

## 🐛 Troubleshooting

### Error: "Network Error" or "Failed to fetch"
**Cause**: Backend URL is incorrect or backend is not running  
**Solution**: 
1. Check `.env` file has correct `REACT_APP_API_URL`
2. Verify backend is deployed and accessible
3. Test with: `curl https://your-backend-url/api/health`

### Error: "CORS policy blocked"
**Cause**: Backend doesn't allow requests from frontend domain  
**Solution**: Add frontend URL to CORS whitelist in backend:
```typescript
// In backend server.ts
app.use(cors({
  origin: ['http://localhost:5173', 'https://your-frontend-domain.com'],
  credentials: true
}));
```

### Error: "MetaMask not found"
**Cause**: User doesn't have MetaMask installed  
**Solution**: The app already handles this - show install prompt

### Error: "Contract not found"
**Cause**: Contract not deployed or wrong address in `.env`  
**Solution**: 
1. Verify contract address in `.env`
2. Check contract is deployed: `npx hardhat verify --network mumbai <address>`

### Error: "Transaction failed"
**Cause**: Insufficient gas or wrong network  
**Solution**: 
1. Ensure user has testnet tokens
2. Check user is on correct network (Mumbai = 80001)
3. Use `switchToCorrectNetwork()` function

---

## 📊 Monitoring Your Integration

### Add Connection Status Indicator

Create a status component to show connection health:

```typescript
import { useEffect, useState } from 'react';
import { checkApiHealth } from './utils/api';
import { verifyContract } from './utils/smartContract';

export function ConnectionStatus() {
  const [apiStatus, setApiStatus] = useState<'checking' | 'online' | 'offline'>('checking');
  const [contractStatus, setContractStatus] = useState<'checking' | 'online' | 'offline'>('checking');

  useEffect(() => {
    const checkConnections = async () => {
      const apiHealthy = await checkApiHealth();
      setApiStatus(apiHealthy ? 'online' : 'offline');

      const contractValid = await verifyContract();
      setContractStatus(contractValid ? 'online' : 'offline');
    };

    checkConnections();
    const interval = setInterval(checkConnections, 30000); // Check every 30s

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg p-3 text-xs">
      <div className="flex items-center gap-2 mb-1">
        <div className={`w-2 h-2 rounded-full ${
          apiStatus === 'online' ? 'bg-green-500' : 
          apiStatus === 'offline' ? 'bg-red-500' : 'bg-yellow-500'
        }`} />
        <span>Database: {apiStatus}</span>
      </div>
      <div className="flex items-center gap-2">
        <div className={`w-2 h-2 rounded-full ${
          contractStatus === 'online' ? 'bg-green-500' : 
          contractStatus === 'offline' ? 'bg-red-500' : 'bg-yellow-500'
        }`} />
        <span>Blockchain: {contractStatus}</span>
      </div>
    </div>
  );
}
```

---

## ✅ Integration Checklist

Before launching, verify:

**Backend Integration:**
- [ ] `.env` file has correct `REACT_APP_API_URL`
- [ ] Backend health endpoint returns 200
- [ ] User registration works
- [ ] User login works
- [ ] Quiz submission saves to database
- [ ] Leaderboard fetches real data
- [ ] Token balance updates correctly

**Blockchain Integration:**
- [ ] `.env` file has correct `REACT_APP_CONTRACT_ADDRESS`
- [ ] Contract is deployed and verified
- [ ] MetaMask connects successfully
- [ ] Can read token balance from contract
- [ ] Can mint tokens (if owner)
- [ ] Network switching works
- [ ] Transaction confirmations display

**User Experience:**
- [ ] Loading states show during API calls
- [ ] Error messages are user-friendly
- [ ] Success messages confirm actions
- [ ] Offline mode works (optional)
- [ ] Connection status visible

---

## 🎯 Next Steps

1. **Complete the backend setup** using `BACKEND_SETUP_GUIDE.md`
2. **Deploy your smart contract** to testnet
3. **Update `.env` file** with real values
4. **Test all features** using the test functions above
5. **Monitor and debug** using browser console
6. **Deploy frontend** with environment variables

---

## 📚 Additional Resources

- **API Documentation**: `/utils/api.ts` - All available API functions
- **Smart Contract Functions**: `/utils/smartContract.ts` - Blockchain interactions
- **Full Setup Guide**: `/BACKEND_SETUP_GUIDE.md` - Complete backend setup
- **Web3 Utilities**: `/utils/web3.ts` - MetaMask integration

---

**Created by Akanksha & Purvai** 💜

Happy Coding! 🚀
