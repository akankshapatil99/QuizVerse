/**
 * IntegrationExample.tsx
 * 
 * This file demonstrates how to use both MongoDB API and Smart Contract functions
 * in your QuizVerse application. Use this as a reference for integrating backend
 * functionality into your existing components.
 * 
 * Created by: Akanksha & Purvai
 */

import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { toast } from 'sonner@2.0.3';

// Import API utilities
import {
  loginUser,
  registerUser,
  saveQuizResult,
  getLeaderboard,
  getUserProfile,
  updateTokenBalance,
  checkApiHealth,
  type User,
  type LeaderboardEntry
} from '../utils/api';

// Import Smart Contract utilities
import {
  getQVTBalance,
  mintQVTReward,
  verifyContract,
  getContractAddress,
  switchToCorrectNetwork
} from '../utils/smartContract';

// Import Web3 utilities
import { connectMetaMask, type WalletInfo } from '../utils/web3';

/**
 * Example Component: Full Integration Demo
 * This shows how to combine backend API and blockchain functionality
 */
export function IntegrationExample() {
  // State management
  const [user, setUser] = useState<User | null>(null);
  const [wallet, setWallet] = useState<WalletInfo | null>(null);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [backendStatus, setBackendStatus] = useState<'checking' | 'online' | 'offline'>('checking');
  const [contractStatus, setContractStatus] = useState<'checking' | 'online' | 'offline'>('checking');

  // Check connections on component mount
  useEffect(() => {
    checkConnections();
  }, []);

  // =====================
  // CONNECTION CHECKS
  // =====================

  const checkConnections = async () => {
    // Check backend API
    const apiHealthy = await checkApiHealth();
    setBackendStatus(apiHealthy ? 'online' : 'offline');

    // Check smart contract
    const contractValid = await verifyContract();
    setContractStatus(contractValid ? 'online' : 'offline');

    if (apiHealthy) {
      console.log('✅ Backend API is accessible');
    } else {
      console.log('❌ Backend API is not accessible');
      toast.error('Backend not connected', {
        description: 'Running in offline mode'
      });
    }

    if (contractValid) {
      console.log('✅ Smart Contract is accessible');
      console.log('📝 Contract Address:', getContractAddress());
    } else {
      console.log('❌ Smart Contract not found');
    }
  };

  // =====================
  // USER AUTHENTICATION
  // =====================

  const handleRegister = async () => {
    const response = await registerUser(
      'user@example.com',
      'Test User',
      'password123'
    );

    if (response.success && response.data) {
      setUser(response.data);
      toast.success('Registration successful!');
    }
  };

  const handleLogin = async () => {
    const response = await loginUser(
      'user@example.com',
      'password123'
    );

    if (response.success && response.data) {
      setUser(response.data.user);
      toast.success('Login successful!');
    }
  };

  // =====================
  // WALLET CONNECTION
  // =====================

  const handleConnectWallet = async () => {
    const walletInfo = await connectMetaMask();
    if (walletInfo) {
      setWallet(walletInfo);

      // Link wallet to user account
      if (user) {
        const response = await updateTokenBalance(user._id, 0); // Just to link wallet
        if (response.success) {
          toast.success('Wallet linked to account!');
        }
      }
    }
  };

  // =====================
  // QUIZ SUBMISSION
  // =====================

  const handleSubmitQuiz = async () => {
    if (!user) {
      toast.error('Please login first');
      return;
    }

    // Example quiz data
    const quizData = {
      quizId: 'math-basics-001',
      subject: 'Mathematics',
      score: 8,
      totalQuestions: 10,
      tokensEarned: 80
    };

    // Save to backend database
    const response = await saveQuizResult(user._id, quizData);

    if (response.success && response.data) {
      // Update local user state
      setUser(response.data);
      toast.success('Quiz result saved!');

      // If wallet is connected, mint blockchain tokens
      if (wallet?.address) {
        const mintSuccess = await mintQVTReward(
          wallet.address,
          quizData.tokensEarned,
          quizData.quizId
        );

        if (mintSuccess) {
          toast.success('Blockchain tokens minted!');
        }
      }
    }
  };

  // =====================
  // LEADERBOARD
  // =====================

  const handleLoadLeaderboard = async () => {
    const response = await getLeaderboard(10);

    if (response.success && response.data) {
      setLeaderboard(response.data);
      toast.success('Leaderboard loaded!');
    }
  };

  // =====================
  // BLOCKCHAIN FUNCTIONS
  // =====================

  const handleCheckBalance = async () => {
    if (!wallet?.address) {
      toast.error('Please connect wallet first');
      return;
    }

    const balance = await getQVTBalance(wallet.address);
    toast.info('QVT Balance', {
      description: `${balance} QVT tokens in your wallet`
    });
  };

  const handleSwitchNetwork = async () => {
    const switched = await switchToCorrectNetwork();
    if (switched) {
      toast.success('Network switched successfully');
    }
  };

  // =====================
  // RENDER
  // =====================

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <Card className="p-6">
          <h1 className="mb-2">QuizVerse Integration Demo</h1>
          <p className="text-sm text-muted-foreground">
            This page demonstrates the integration between MongoDB backend and Solidity smart contracts.
          </p>
        </Card>

        {/* Connection Status */}
        <Card className="p-6">
          <h3 className="mb-4">Connection Status</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${
                backendStatus === 'online' ? 'bg-green-500' :
                backendStatus === 'offline' ? 'bg-red-500' : 'bg-yellow-500'
              }`} />
              <div>
                <p className="text-sm">Backend API</p>
                <Badge variant={backendStatus === 'online' ? 'default' : 'destructive'}>
                  {backendStatus}
                </Badge>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${
                contractStatus === 'online' ? 'bg-green-500' :
                contractStatus === 'offline' ? 'bg-red-500' : 'bg-yellow-500'
              }`} />
              <div>
                <p className="text-sm">Smart Contract</p>
                <Badge variant={contractStatus === 'online' ? 'default' : 'destructive'}>
                  {contractStatus}
                </Badge>
              </div>
            </div>
          </div>
          <Button onClick={checkConnections} variant="outline" className="mt-4 w-full">
            Refresh Status
          </Button>
        </Card>

        {/* User Authentication */}
        <Card className="p-6">
          <h3 className="mb-4">User Authentication</h3>
          {user ? (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
              <p className="text-sm">Logged in as: <strong>{user.name}</strong></p>
              <p className="text-sm">Email: {user.email}</p>
              <p className="text-sm">Tokens: {user.totalTokens} QVT</p>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground mb-4">Not logged in</p>
          )}
          <div className="flex gap-2">
            <Button onClick={handleRegister} variant="outline">
              Register Demo User
            </Button>
            <Button onClick={handleLogin} variant="outline">
              Login Demo User
            </Button>
          </div>
        </Card>

        {/* Wallet Connection */}
        <Card className="p-6">
          <h3 className="mb-4">Wallet Connection</h3>
          {wallet ? (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <p className="text-sm">Connected: <strong>{wallet.address.substring(0, 10)}...</strong></p>
              <p className="text-sm">Chain ID: {wallet.chainId}</p>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground mb-4">Wallet not connected</p>
          )}
          <div className="flex gap-2">
            <Button onClick={handleConnectWallet} variant="outline">
              Connect MetaMask
            </Button>
            <Button onClick={handleSwitchNetwork} variant="outline">
              Switch Network
            </Button>
            <Button onClick={handleCheckBalance} variant="outline">
              Check Balance
            </Button>
          </div>
        </Card>

        {/* Quiz Submission */}
        <Card className="p-6">
          <h3 className="mb-4">Quiz Submission</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Submit a demo quiz result to test backend and blockchain integration
          </p>
          <Button onClick={handleSubmitQuiz} className="w-full">
            Submit Demo Quiz Result
          </Button>
        </Card>

        {/* Leaderboard */}
        <Card className="p-6">
          <h3 className="mb-4">Leaderboard</h3>
          {leaderboard.length > 0 ? (
            <div className="space-y-2 mb-4">
              {leaderboard.map((entry, index) => (
                <div
                  key={entry._id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold">#{entry.rank}</span>
                    <span className="text-sm">{entry.name}</span>
                  </div>
                  <Badge>{entry.totalTokens} QVT</Badge>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground mb-4">
              No leaderboard data loaded
            </p>
          )}
          <Button onClick={handleLoadLeaderboard} variant="outline" className="w-full">
            Load Leaderboard
          </Button>
        </Card>

        {/* Documentation Links */}
        <Card className="p-6">
          <h3 className="mb-4">Documentation</h3>
          <div className="space-y-2">
            <p className="text-sm">
              📚 <strong>Backend Setup Guide:</strong> See <code>/BACKEND_SETUP_GUIDE.md</code>
            </p>
            <p className="text-sm">
              🚀 <strong>Quick Start:</strong> See <code>/INTEGRATION_QUICK_START.md</code>
            </p>
            <p className="text-sm">
              🔧 <strong>API Functions:</strong> See <code>/utils/api.ts</code>
            </p>
            <p className="text-sm">
              ⛓️ <strong>Smart Contract:</strong> See <code>/utils/smartContract.ts</code>
            </p>
            <p className="text-sm">
              💼 <strong>Web3 Utils:</strong> See <code>/utils/web3.ts</code>
            </p>
          </div>
        </Card>

        {/* Footer */}
        <Card className="p-6 text-center">
          <p className="text-sm text-muted-foreground">
            Created with ❤️ by <strong>Akanksha</strong> & <strong>Purvai</strong>
          </p>
          <div className="flex justify-center gap-4 mt-2 text-xs text-muted-foreground">
            <a href="mailto:3022411004@despu.edu.in">Akanksha's Email</a>
            <span>•</span>
            <a href="mailto:3022411005@despu.edu.in">Purvai's Email</a>
          </div>
        </Card>
      </div>
    </div>
  );
}

/**
 * USAGE EXAMPLES IN YOUR ACTUAL APP:
 * 
 * 1. In your AuthScreen component, use loginUser() and registerUser()
 * 2. In your QuizResults component, use saveQuizResult() after quiz completion
 * 3. In your HomePage component, use getLeaderboard() to load real data
 * 4. In your WalletDisplay component, use getQVTBalance() to show blockchain balance
 * 5. When user completes quiz with wallet connected, use mintQVTReward()
 * 
 * See INTEGRATION_QUICK_START.md for complete examples!
 */
