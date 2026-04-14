# QuizVerse 🚀
**Gamifying Education through Web3 Rewards**

QuizVerse is a cutting-edge, gamified e-learning platform developed by **Team QuizzyBees**. It addresses the challenge of low engagement in traditional online education by introducing a tangible incentive loop powered by blockchain technology.

---

## 🌟 Project Vision
Traditional online learning often lacks the motivational pull to keep students engaged. QuizVerse bridges this gap at the intersection of **EdTech and Web3**. By rewarding knowledge with blockchain-backed crypto tokens, we make learning not just educational, but rewarding and fun.

## 🎯 Key Features
- **Diverse Subjects**: Comprehensive quizzes across Science, Mathematics, Law, and Finance.
- **Incentive Loop**: Earn crypto tokens for every correct answer.
- **Redemption System**: Use tokens for:
  - Premium Quizzes
  - Industry-recognized Certifications
  - Leaderboard Rewards
- **Progress Tracking**: Secure and transparent recording of scores and rewards.

## 🛠️ Technical Stack
- **Frontend**: React (Vite) for a responsive and dynamic user experience.
- **Backend**: Node.js & Express.js for robust API management.
- **Database**: MongoDB for storing user profiles, quiz data, and progress.
- **Blockchain**: Solidity smart contracts on the **Ethereum Testnet (Sepolia)** for secure token distribution.

## 🔄 Core Workflow
1. **Sign-up**: Create a student profile.
2. **Quiz Selection**: Choose from various subject modules.
3. **Answering**: Take interactive quizzes.
4. **Token Rewards**: Successful completions trigger on-chain token distributions.
5. **Profile Tracking**: View scores and token balances in your personalized dashboard.

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v16+)
- MongoDB connection string
- Ethereum Wallet (e.g., MetaMask) with Sepolia Test ETH

### 2. Installation
**Frontend:**
```bash
cd QUIZ_FULL_PROJECT_UPDATED
npm install
```

**Backend:**
```bash
cd backend
npm install
```

**Hardhat (Contracts):**
```bash
cd hardhat
npm install
```

### 3. Smart Contract Deployment
1. Navigate to the `hardhat/` directory.
2. Create a `.env` file with:
   - `RPC_URL` (e.g., from Infura/Alchemy)
   - `PRIVATE_KEY`
   - `ETHERSCAN_API_KEY`
3. Compile and deploy:
   ```bash
   npx hardhat compile
   npx hardhat run scripts/deploy.js --network sepolia
   ```
4. Copy the deployed contract address and the artifact (`hardhat/artifacts/contracts/QVTToken.sol/QVTToken.json`) to `backend/artifacts/QVTToken.json`.

### 4. Backend Configuration
Create `backend/.env` with the following:
```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
RPC_URL=https://sepolia.infura.io/v3/YOUR_KEY
OWNER_PRIVATE_KEY=your_private_key
CONTRACT_ADDRESS=your_deployed_contract_address
```

### 5. Running the Application
**Backend:**
```bash
cd backend
npm run dev
```

**Frontend:**
```bash
# In the project root
npm run dev
```

---

## 📡 API Endpoints
- **POST** `/api/chain/rewardQuiz`: Triggers token distribution.
- **GET** `/api/chain/userRewards/:addr`: Fetches rewards for a specific user.

---
---

## 📈 Project Evolution
QuizVerse is constantly evolving. We follow a robust branching strategy to ensure code quality and stable releases. Recent updates include enhanced documentation and streamlined CI/CD workflows.

Developed with ❤️ by **QuizzyBees**


