# QuizVerse Backend Setup Guide

This guide will help you set up the MongoDB backend and deploy your QVT token smart contract for the QuizVerse platform.

## Table of Contents
1. [MongoDB Backend Setup](#mongodb-backend-setup)
2. [Smart Contract Development & Deployment](#smart-contract-deployment)
3. [Environment Configuration](#environment-configuration)
4. [Testing & Verification](#testing-verification)

---

## 1. MongoDB Backend Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account (free tier available)
- Basic knowledge of Express.js

### Step 1: Create MongoDB Database

1. **Sign up for MongoDB Atlas** (free): https://www.mongodb.com/cloud/atlas/register
2. **Create a new cluster**:
   - Choose free tier (M0)
   - Select region closest to your users
   - Cluster name: `quizverse-db`

3. **Create database user**:
   - Database Access → Add New Database User
   - Username: `quizverse-admin`
   - Password: (generate secure password)
   - Grant read/write access

4. **Whitelist IP addresses**:
   - Network Access → Add IP Address
   - Allow access from anywhere (0.0.0.0/0) for development
   - For production, whitelist only your server IPs

5. **Get connection string**:
   - Clusters → Connect → Connect your application
   - Copy connection string: `mongodb+srv://quizverse-admin:<password>@cluster0.xxxxx.mongodb.net/quizverse?retryWrites=true&w=majority`

### Step 2: Backend API Development

Create a new Node.js project for your backend:

```bash
mkdir quizverse-backend
cd quizverse-backend
npm init -y
```

**Install dependencies:**
```bash
npm install express mongoose cors dotenv bcryptjs jsonwebtoken
npm install --save-dev typescript @types/express @types/node nodemon ts-node
```

**Project Structure:**
```
quizverse-backend/
├── src/
│   ├── models/
│   │   ├── User.ts
│   │   ├── Quiz.ts
│   │   └── Transaction.ts
│   ├── routes/
│   │   ├── users.ts
│   │   ├── quizzes.ts
│   │   ├── leaderboard.ts
│   │   └── tokens.ts
│   ├── middleware/
│   │   └── auth.ts
│   ├── config/
│   │   └── database.ts
│   └── server.ts
├── .env
├── package.json
└── tsconfig.json
```

### Step 3: Database Models

**User Model** (`src/models/User.ts`):
```typescript
import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  email: string;
  name: string;
  password: string;
  totalTokens: number;
  walletAddress?: string;
  achievements: string[];
  quizHistory: {
    quizId: string;
    subject: string;
    score: number;
    totalQuestions: number;
    tokensEarned: number;
    completedAt: Date;
  }[];
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    name: { type: String, required: true },
    password: { type: String, required: true },
    totalTokens: { type: Number, default: 0 },
    walletAddress: { type: String, default: null },
    achievements: [{ type: String }],
    quizHistory: [
      {
        quizId: String,
        subject: String,
        score: Number,
        totalQuestions: Number,
        tokensEarned: Number,
        completedAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model<IUser>('User', UserSchema);
```

**Transaction Model** (`src/models/Transaction.ts`):
```typescript
import mongoose, { Schema, Document } from 'mongoose';

export interface ITransaction extends Document {
  userId: mongoose.Types.ObjectId;
  type: 'earn' | 'transfer' | 'bonus';
  amount: number;
  description: string;
  txHash?: string;
  createdAt: Date;
}

const TransactionSchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: ['earn', 'transfer', 'bonus'], required: true },
    amount: { type: Number, required: true },
    description: { type: String, required: true },
    txHash: { type: String, default: null },
  },
  { timestamps: true }
);

export default mongoose.model<ITransaction>('Transaction', TransactionSchema);
```

### Step 4: API Routes

**User Routes** (`src/routes/users.ts`):
```typescript
import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User';

const router = express.Router();

// Register
router.post('/register', async (req, res) => {
  try {
    const { email, name, password } = req.body;
    
    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = new User({
      email,
      name,
      password: hashedPassword,
    });

    await user.save();

    // Generate token
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET!, {
      expiresIn: '7d',
    });

    res.status(201).json({
      data: {
        user: {
          _id: user._id,
          email: user.email,
          name: user.name,
          totalTokens: user.totalTokens,
        },
        token,
      },
    });
  } catch (error) {
    res.status(500).json({ error: 'Registration failed' });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Check password
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Generate token
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET!, {
      expiresIn: '7d',
    });

    res.json({
      data: {
        user: {
          _id: user._id,
          email: user.email,
          name: user.name,
          totalTokens: user.totalTokens,
          walletAddress: user.walletAddress,
        },
        token,
      },
    });
  } catch (error) {
    res.status(500).json({ error: 'Login failed' });
  }
});

export default router;
```

**Quiz Routes** (`src/routes/quizzes.ts`):
```typescript
import express from 'express';
import User from '../models/User';
import Transaction from '../models/Transaction';
import { authMiddleware } from '../middleware/auth';

const router = express.Router();

// Submit quiz result
router.post('/submit', authMiddleware, async (req, res) => {
  try {
    const { userId, quizId, subject, score, totalQuestions, tokensEarned } = req.body;

    // Update user
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    user.totalTokens += tokensEarned;
    user.quizHistory.push({
      quizId,
      subject,
      score,
      totalQuestions,
      tokensEarned,
      completedAt: new Date(),
    });

    await user.save();

    // Create transaction record
    const transaction = new Transaction({
      userId: user._id,
      type: 'earn',
      amount: tokensEarned,
      description: `Earned from ${subject} quiz`,
    });

    await transaction.save();

    res.json({ data: user });
  } catch (error) {
    res.status(500).json({ error: 'Failed to save quiz result' });
  }
});

// Get quiz history
router.get('/history/:userId', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ data: user.quizHistory });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch quiz history' });
  }
});

export default router;
```

**Leaderboard Routes** (`src/routes/leaderboard.ts`):
```typescript
import express from 'express';
import User from '../models/User';

const router = express.Router();

// Get leaderboard
router.get('/', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit as string) || 10;

    const users = await User.find()
      .sort({ totalTokens: -1 })
      .limit(limit)
      .select('name totalTokens walletAddress');

    const leaderboard = users.map((user, index) => ({
      _id: user._id,
      name: user.name,
      totalTokens: user.totalTokens,
      rank: index + 1,
      walletAddress: user.walletAddress,
    }));

    res.json({ data: leaderboard });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
});

// Get user rank
router.get('/rank/:userId', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const rank = await User.countDocuments({ totalTokens: { $gt: user.totalTokens } }) + 1;
    const totalUsers = await User.countDocuments();

    res.json({ data: { rank, totalUsers } });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get rank' });
  }
});

export default router;
```

**Server Setup** (`src/server.ts`):
```typescript
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

import userRoutes from './routes/users';
import quizRoutes from './routes/quizzes';
import leaderboardRoutes from './routes/leaderboard';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/users', userRoutes);
app.use('/api/quizzes', quizRoutes);
app.use('/api/leaderboard', leaderboardRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Database connection
mongoose
  .connect(process.env.MONGODB_URI!)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('❌ MongoDB connection error:', error);
  });
```

**Environment Variables** (`.env`):
```env
MONGODB_URI=mongodb+srv://quizverse-admin:<password>@cluster0.xxxxx.mongodb.net/quizverse
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
PORT=5000
NODE_ENV=development
```

### Step 5: Deploy Backend

**Option 1: Railway (Recommended)**
1. Create account at https://railway.app
2. New Project → Deploy from GitHub
3. Connect your backend repository
4. Add environment variables
5. Deploy automatically

**Option 2: Render**
1. Create account at https://render.com
2. New Web Service → Connect repository
3. Build command: `npm install && npm run build`
4. Start command: `node dist/server.js`
5. Add environment variables

**Option 3: Heroku**
```bash
heroku create quizverse-api
heroku config:set MONGODB_URI="your-connection-string"
heroku config:set JWT_SECRET="your-secret"
git push heroku main
```

---

## 2. Smart Contract Development & Deployment

### Prerequisites
- MetaMask wallet with testnet funds
- Basic Solidity knowledge
- Node.js installed

### Step 1: QVT Token Smart Contract

Create `QVTToken.sol`:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract QVTToken is ERC20, Ownable {
    // Mapping to track rewards per user
    mapping(address => uint256) public userRewards;
    
    // Mapping to track quiz completions
    mapping(address => mapping(string => bool)) public quizCompleted;
    
    // Events
    event QuizReward(address indexed user, uint256 amount, string quizId);
    event BonusReward(address indexed user, uint256 amount, string reason);
    
    constructor() ERC20("QuizVerse Token", "QVT") Ownable(msg.sender) {
        // Mint initial supply to contract owner
        _mint(msg.sender, 1000000 * 10**decimals()); // 1 million tokens
    }
    
    /**
     * @dev Reward user for completing a quiz
     * @param user Address of the user
     * @param amount Amount of tokens to reward
     * @param quizId Unique identifier for the quiz
     */
    function rewardQuizCompletion(
        address user,
        uint256 amount,
        string memory quizId
    ) public onlyOwner {
        require(user != address(0), "Invalid user address");
        require(amount > 0, "Amount must be greater than 0");
        require(!quizCompleted[user][quizId], "Quiz already completed");
        
        quizCompleted[user][quizId] = true;
        userRewards[user] += amount;
        
        _mint(user, amount);
        
        emit QuizReward(user, amount, quizId);
    }
    
    /**
     * @dev Give bonus rewards to user
     * @param user Address of the user
     * @param amount Amount of tokens to reward
     * @param reason Reason for the bonus
     */
    function giveBonusReward(
        address user,
        uint256 amount,
        string memory reason
    ) public onlyOwner {
        require(user != address(0), "Invalid user address");
        require(amount > 0, "Amount must be greater than 0");
        
        userRewards[user] += amount;
        
        _mint(user, amount);
        
        emit BonusReward(user, amount, reason);
    }
    
    /**
     * @dev Get total rewards earned by a user
     * @param user Address of the user
     * @return Total rewards earned
     */
    function getUserRewards(address user) public view returns (uint256) {
        return userRewards[user];
    }
    
    /**
     * @dev Check if user has completed a specific quiz
     * @param user Address of the user
     * @param quizId Quiz identifier
     * @return Whether quiz is completed
     */
    function hasCompletedQuiz(address user, string memory quizId) public view returns (bool) {
        return quizCompleted[user][quizId];
    }
    
    /**
     * @dev Burn tokens (optional feature)
     * @param amount Amount to burn
     */
    function burn(uint256 amount) public {
        _burn(msg.sender, amount);
    }
}
```

### Step 2: Development Environment Setup

```bash
mkdir quizverse-contracts
cd quizverse-contracts
npm init -y
npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox
npm install @openzeppelin/contracts
npx hardhat init
```

Create `hardhat.config.js`:

```javascript
require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

module.exports = {
  solidity: "0.8.20",
  networks: {
    // Polygon Mumbai Testnet
    mumbai: {
      url: process.env.MUMBAI_RPC_URL || "https://rpc-mumbai.maticvigil.com",
      accounts: [process.env.PRIVATE_KEY],
      chainId: 80001,
    },
    // Polygon Mainnet
    polygon: {
      url: process.env.POLYGON_RPC_URL || "https://polygon-rpc.com",
      accounts: [process.env.PRIVATE_KEY],
      chainId: 137,
    },
    // BSC Testnet
    bscTestnet: {
      url: "https://data-seed-prebsc-1-s1.binance.org:8545",
      accounts: [process.env.PRIVATE_KEY],
      chainId: 97,
    },
  },
  etherscan: {
    apiKey: {
      polygonMumbai: process.env.POLYGONSCAN_API_KEY,
      polygon: process.env.POLYGONSCAN_API_KEY,
      bscTestnet: process.env.BSCSCAN_API_KEY,
    },
  },
};
```

### Step 3: Deploy Script

Create `scripts/deploy.js`:

```javascript
const hre = require("hardhat");

async function main() {
  console.log("Deploying QVT Token Contract...");

  const QVTToken = await hre.ethers.getContractFactory("QVTToken");
  const qvt = await QVTToken.deploy();

  await qvt.waitForDeployment();

  const address = await qvt.getAddress();
  console.log("✅ QVT Token deployed to:", address);
  console.log("📝 Save this address to your .env file!");
  
  // Verify contract on blockchain explorer
  if (network.name !== "hardhat" && network.name !== "localhost") {
    console.log("Waiting for block confirmations...");
    await qvt.deploymentTransaction().wait(6);
    
    console.log("Verifying contract...");
    await hre.run("verify:verify", {
      address: address,
      constructorArguments: [],
    });
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
```

### Step 4: Get Testnet Funds

**For Polygon Mumbai:**
1. Visit https://faucet.polygon.technology/
2. Enter your wallet address
3. Request test MATIC

**For BSC Testnet:**
1. Visit https://testnet.binance.org/faucet-smart
2. Enter your wallet address
3. Request test BNB

### Step 5: Deploy Contract

```bash
# Deploy to Mumbai testnet
npx hardhat run scripts/deploy.js --network mumbai

# Deploy to BSC testnet
npx hardhat run scripts/deploy.js --network bscTestnet
```

**Save the deployed contract address!**

### Step 6: Verify Contract (Optional but Recommended)

```bash
npx hardhat verify --network mumbai <CONTRACT_ADDRESS>
```

---

## 3. Environment Configuration

### Frontend Environment Variables

Create `.env` file in your frontend project root:

```env
# MongoDB Backend API
REACT_APP_API_URL=https://your-backend.railway.app/api

# Smart Contract
REACT_APP_CONTRACT_ADDRESS=0x1234567890123456789012345678901234567890
REACT_APP_CHAIN_ID=80001

# Optional: Analytics, etc.
REACT_APP_ANALYTICS_ID=your-analytics-id
```

### Update Your Frontend

In your QuizVerse frontend, the API calls are already set up in `/utils/api.ts` and smart contract functions in `/utils/smartContract.ts`. Just add the environment variables!

---

## 4. Testing & Verification

### Test Backend API

```bash
# Health check
curl https://your-backend.railway.app/api/health

# Register user
curl -X POST https://your-backend.railway.app/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","name":"Test User","password":"password123"}'
```

### Test Smart Contract

Create `scripts/test-contract.js`:

```javascript
const hre = require("hardhat");

async function main() {
  const contractAddress = "YOUR_DEPLOYED_CONTRACT_ADDRESS";
  const QVTToken = await hre.ethers.getContractAt("QVTToken", contractAddress);
  
  // Get token info
  const name = await QVTToken.name();
  const symbol = await QVTToken.symbol();
  const totalSupply = await QVTToken.totalSupply();
  
  console.log("Token Name:", name);
  console.log("Token Symbol:", symbol);
  console.log("Total Supply:", hre.ethers.formatEther(totalSupply));
  
  // Test minting (you must be owner)
  const userAddress = "0x..."; // Test user address
  const rewardAmount = hre.ethers.parseEther("10"); // 10 QVT
  
  const tx = await QVTToken.rewardQuizCompletion(
    userAddress,
    rewardAmount,
    "quiz-math-001"
  );
  
  await tx.wait();
  console.log("✅ Reward minted successfully!");
  
  // Check balance
  const balance = await QVTToken.balanceOf(userAddress);
  console.log("User Balance:", hre.ethers.formatEther(balance));
}

main().catch(console.error);
```

Run:
```bash
npx hardhat run scripts/test-contract.js --network mumbai
```

---

## 5. Integration Checklist

- [ ] MongoDB database created and configured
- [ ] Backend API deployed and accessible
- [ ] Smart contract deployed to testnet
- [ ] Contract address added to frontend `.env`
- [ ] Backend API URL added to frontend `.env`
- [ ] Test user registration works
- [ ] Test quiz submission saves to database
- [ ] Test token minting from smart contract
- [ ] Test wallet connection
- [ ] Test leaderboard fetches real data
- [ ] Verify contract on block explorer

---

## 6. Next Steps - Production Ready

### Security Enhancements
1. **Rate limiting** on API endpoints
2. **Input validation** and sanitization
3. **HTTPS only** connections
4. **Environment-specific** configurations
5. **API key rotation** strategy

### Smart Contract Security
1. **Audit** contract code (use OpenZeppelin Defender)
2. **Multi-sig wallet** for contract ownership
3. **Pause functionality** for emergencies
4. **Upgrade proxy pattern** for future updates

### Monitoring
1. **Error tracking** (Sentry)
2. **Performance monitoring** (New Relic)
3. **Blockchain monitoring** (Tenderly)
4. **Uptime monitoring** (Better Uptime)

---

## 7. Cost Estimates

### Development Phase (Testnet)
- **MongoDB Atlas**: Free (M0 tier)
- **Backend Hosting**: Free - $7/month (Railway/Render)
- **Testnet Tokens**: Free (from faucets)
- **Total**: $0 - $7/month

### Production Phase
- **MongoDB Atlas**: $9-25/month (M10-M20 tier)
- **Backend Hosting**: $25-50/month
- **Smart Contract Deployment**: ~$50-200 (one-time, depends on gas)
- **Domain**: $10-15/year
- **Total**: $50-100/month + one-time costs

---

## 8. Support Resources

- **MongoDB Docs**: https://docs.mongodb.com/
- **Hardhat Docs**: https://hardhat.org/docs
- **OpenZeppelin**: https://docs.openzeppelin.com/
- **Polygon Docs**: https://docs.polygon.technology/
- **BSC Docs**: https://docs.bnbchain.org/

---

## 9. Common Issues & Solutions

### Issue: "Cannot connect to MongoDB"
**Solution**: Check IP whitelist and connection string format

### Issue: "Insufficient funds for gas"
**Solution**: Get more testnet tokens from faucet

### Issue: "Contract verification failed"
**Solution**: Ensure contract code matches deployed bytecode

### Issue: "CORS error from API"
**Solution**: Add frontend URL to CORS whitelist in backend

---

## Contributors
Created with ❤️ by **Akanksha** & **Purvai**

For questions: 
- Akanksha: 3022411004@despu.edu.in
- Purvai: 3022411005@despu.edu.in

---

**Good luck with your deployment! 🚀**
