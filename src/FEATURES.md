# Quizverse Features

## 🎓 Educational Platform
Quizverse is a gamified learning platform that rewards students with cryptocurrency tokens for correct answers.

## 🔑 Key Features

### 1. **User Authentication**
- Email/Password login and signup
- MetaMask wallet-based authentication
- Secure session management
- User profile with stats

### 2. **Multiple Subjects**
Nine comprehensive subjects available:
- 🧪 **Science** - Physics, Chemistry, Biology, Astronomy, Environment
- 🔢 **Mathematics** - Arithmetic, Geometry, Algebra, Number Theory, Fractions
- ⚖️ **Law** - Constitutional, Criminal, Contract, Tort, Property Law
- 💰 **Finance** - Personal Finance, Stock Market, Banking, Investment, Economics
- 🕰️ **History** - World Wars, Ancient Civilizations, American History, Medieval Period, Modern History
- 🌍 **Geography** - World Capitals, Continents & Oceans, Landmarks, Rivers & Mountains, Countries & Flags
- 💻 **Computer Science** - Programming, Web Development, Data Structures, Databases, Cybersecurity
- 🧠 **Psychology** - Psychology Basics, Developmental, Social, Abnormal, Memory & Learning
- 📚 **English** - Grammar Basics, Punctuation & Spelling, Literary Terms, Writing Skills, Famous Literature

### 3. **Extensive Quiz Library**
- **5 quizzes per subject** across 9 subjects (expandable to 20 per subject)
- Each quiz contains 10 unique questions
- **450+ total questions** currently available
- Difficulty levels: Easy, Medium, Hard
- No repeated questions across quizzes
- Covering diverse topics from Science to Foreign Languages

### 4. **Crypto Token Rewards (QVT)**
- **10 QVT** per correct answer
- **100 QVT bonus** for perfect quiz scores
- Real-time token tracking
- Integration with MetaMask wallet

### 5. **MetaMask Integration**
- Connect Web3 wallet (MetaMask)
- View wallet address and network
- Track tokens on-chain (mock implementation)
- Copy address functionality
- Network detection (Ethereum, Polygon, BSC, etc.)
- Account switching detection

### 6. **Gamification Features**
- 🏆 Achievement badges based on token milestones
- 📊 Leaderboard with top performers
- 🎯 Streak tracking
- 📈 Progress statistics
- 🎉 Animated celebrations for correct answers
- 🎊 Confetti effects
- ⭐ Token collection animations

### 7. **Interactive UI/UX**
- Smooth animations with Motion (Framer Motion)
- **✨ Animated Logo** - Eye-catching brand identity with:
  - Floating particle effects (stars, sparkles, zaps)
  - Gradient text animations
  - Glowing background rings
  - Shimmer effects on hover
  - Spring-based entrance animations
  - Rotating icon with hover interactions
  - Color-shifting gradients on "QuizVerse" text
  - Animated underline reveal
  - Typing effect subtitle (on large size)
- Responsive design (mobile, tablet, desktop)
- Dark mode support
- Beautiful gradient backgrounds
- Floating animation effects
- Instant feedback on answers
- Progress tracking bars
- **🔊 Sound Effects** - Interactive audio feedback for:
  - Correct answers (pleasant chime)
  - Wrong answers (gentle error tone)
  - Token collection (coin pickup sound)
  - Perfect score celebration (triumphant fanfare)
  - Achievement unlocks (level-up sound)
  - Button clicks (subtle UI feedback)
  - Card hovers (minimal audio cue)
  - Toggle sound on/off control

### 8. **Quiz Features**
- Subject selection screen
- Quiz selection with difficulty indicators
- Question counter and progress bar
- Multiple choice questions
- Visual answer feedback (correct/incorrect)
- Submit protection (can't skip without answering)
- Detailed results screen

## 🔮 Future Enhancements

### Planned Features:
1. **Expand Quiz Library** - Add 15 more quizzes per subject (total 20)
2. **Smart Contract Integration** - Real QVT token minting on blockchain
3. **NFT Badges** - Mint achievement NFTs for milestones
4. **Global Leaderboard** - Real-time ranking with blockchain verification
5. **Quiz Creation** - Allow users to create and share quizzes
6. **Multiplayer Mode** - Compete in real-time with other students
7. **Study Groups** - Team-based learning and competitions
8. **Token Marketplace** - Redeem QVT for courses, certificates, or prizes
9. **Mobile App** - Native iOS and Android applications
10. **API Integration** - Connect with educational platforms

## 🛠️ Technical Stack

- **Frontend**: React + TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Motion (Framer Motion)
- **Web3**: ethers.js (MetaMask integration)
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Notifications**: Sonner

## 📱 How to Use

1. **Sign Up/Login** - Create an account or login with existing credentials
2. **Connect Wallet** (Optional) - Link your MetaMask wallet to receive tokens
3. **Choose Subject** - Select from Science, Maths, Law, or Finance
4. **Pick a Quiz** - Choose from available quizzes (Easy/Medium/Hard)
5. **Answer Questions** - Select the correct answer from 4 options
6. **Earn Tokens** - Get 10 QVT per correct answer
7. **Perfect Score Bonus** - Score 100% to get 100 extra QVT!
8. **Track Progress** - View your total tokens and climb the leaderboard

## 🔐 Security Notes

- This is a **prototype/demo** implementation
- Smart contract integration is mocked for demonstration
- Real production implementation would require:
  - Proper smart contracts on mainnet
  - Secure backend API
  - Database for user data
  - OAuth authentication
  - Rate limiting and anti-cheating measures

## 💡 Educational Value

Quizverse combines:
- **Knowledge Building** - Learn through interactive quizzes
- **Financial Literacy** - Understand crypto and blockchain
- **Gamification** - Stay motivated with rewards
- **Real-World Skills** - Practical knowledge in 4 key subjects

---

**Built with ❤️ for the future of education**