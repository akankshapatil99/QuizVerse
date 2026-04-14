import { useState, useEffect } from "react";
import { AuthScreen } from "./components/AuthScreen";
import { HomePage } from "./components/HomePage";
import { QuizSelection } from "./components/QuizSelection";
import { QuizQuestion } from "./components/QuizQuestion";
import { QuizResults } from "./components/QuizResults";
import { WelcomeGuide } from "./components/WelcomeGuide";
import { Toaster } from "./components/ui/sonner";
import { quizzesBySubject, Question } from "./data/quizData";
import { 
  connectMetaMask, 
  disconnectWallet, 
  setupWalletListeners, 
  removeWalletListeners,
  WalletInfo
} from "./utils/web3";
import { toast } from "sonner@2.0.3";

type AppState = "auth" | "home" | "quizSelection" | "quiz" | "results";

export default function App() {
  // Auth state
  const [appState, setAppState] = useState<AppState>("auth");
  const [userEmail, setUserEmail] = useState("");
  const [userName, setUserName] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showWelcomeGuide, setShowWelcomeGuide] = useState(false);

  // Wallet state
  const [walletInfo, setWalletInfo] = useState<WalletInfo | null>(null);

  // Quiz state
  const [currentSubject, setCurrentSubject] = useState<string>("");
  const [currentQuizId, setCurrentQuizId] = useState<number>(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [totalTokens, setTotalTokens] = useState(0);
  const [tokensEarned, setTokensEarned] = useState(0);

  const currentQuizzes = currentSubject ? quizzesBySubject[currentSubject] : [];
  const currentQuiz = currentQuizzes.find(q => q.id === currentQuizId);
  const currentQuestions = currentQuiz?.questions || [];

  // Setup wallet listeners
  useEffect(() => {
    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        setWalletInfo(null);
        toast.info("Wallet disconnected");
      } else {
        setWalletInfo(prev => prev ? { ...prev, address: accounts[0] } : null);
        toast.info("Wallet account changed");
      }
    };

    const handleChainChanged = (chainId: string) => {
      setWalletInfo(prev => prev ? { ...prev, chainId: parseInt(chainId, 16) } : null);
      toast.info("Network changed");
      window.location.reload();
    };

    setupWalletListeners(handleAccountsChanged, handleChainChanged);

    return () => {
      removeWalletListeners(handleAccountsChanged, handleChainChanged);
    };
  }, []);

  // Authentication handlers
  const handleLogin = (email: string, name: string) => {
    setUserEmail(email);
    setUserName(name);
    setIsAuthenticated(true);
    setAppState("home");
    
    // Show welcome guide for new users
    const hasSeenGuide = localStorage.getItem("hasSeenWelcomeGuide");
    if (!hasSeenGuide) {
      setShowWelcomeGuide(true);
    }
  };

  const handleLogout = () => {
    setUserEmail("");
    setUserName("");
    setIsAuthenticated(false);
    setWalletInfo(null);
    setTotalTokens(0);
    setAppState("auth");
    toast.success("Logged out successfully");
  };

  // Wallet handlers
  const handleConnectWallet = async () => {
    const wallet = await connectMetaMask();
    if (wallet) {
      setWalletInfo(wallet);
      
      // If not authenticated, log them in with wallet address
      if (!isAuthenticated) {
        const shortAddress = wallet.address.substring(0, 8);
        handleLogin(wallet.address, `User ${shortAddress}`);
      }
    }
  };

  const handleDisconnectWallet = () => {
    disconnectWallet();
    setWalletInfo(null);
  };

  // Quiz navigation handlers
  const handleSubjectSelect = (subject: string) => {
    setCurrentSubject(subject);
    setAppState("quizSelection");
  };

  const handleQuizSelect = (quizId: number) => {
    setCurrentQuizId(quizId);
    setAppState("quiz");
    setCurrentQuestionIndex(0);
    setScore(0);
    setTokensEarned(0);
  };

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore(score + 1);
      const tokenReward = 10;
      setTokensEarned(tokensEarned + tokenReward);
      setTotalTokens(totalTokens + tokenReward);
    }

    if (currentQuestionIndex < currentQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Check for perfect score bonus
      const finalScore = isCorrect ? score + 1 : score;
      if (finalScore === currentQuestions.length) {
        const bonusTokens = 100;
        setTotalTokens(totalTokens + bonusTokens + (isCorrect ? 10 : 0));
      }
      setAppState("results");
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setTokensEarned(0);
    setAppState("quiz");
  };

  const handleBackToQuizSelection = () => {
    setAppState("quizSelection");
    setCurrentQuizId(0);
    setCurrentQuestionIndex(0);
    setScore(0);
    setTokensEarned(0);
  };

  const handleHome = () => {
    setAppState("home");
    setCurrentSubject("");
    setCurrentQuizId(0);
    setCurrentQuestionIndex(0);
    setScore(0);
    setTokensEarned(0);
  };

  const handleCloseWelcomeGuide = () => {
    setShowWelcomeGuide(false);
    localStorage.setItem("hasSeenWelcomeGuide", "true");
  };

  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-center" richColors />
      
      {showWelcomeGuide && <WelcomeGuide onClose={handleCloseWelcomeGuide} />}
      
      {appState === "auth" && (
        <AuthScreen 
          onLogin={handleLogin}
          onConnectWallet={handleConnectWallet}
        />
      )}
      
      {appState === "home" && (
        <HomePage 
          onSubjectSelect={handleSubjectSelect}
          totalTokens={totalTokens}
          userName={userName}
          walletInfo={walletInfo}
          onConnectWallet={handleConnectWallet}
          onDisconnectWallet={handleDisconnectWallet}
          onLogout={handleLogout}
        />
      )}

      {appState === "quizSelection" && currentQuizzes.length > 0 && (
        <QuizSelection
          subject={currentSubject}
          quizzes={currentQuizzes}
          onSelectQuiz={handleQuizSelect}
          onBack={handleHome}
        />
      )}
      
      {appState === "quiz" && currentQuestions.length > 0 && (
        <QuizQuestion
          question={currentQuestions[currentQuestionIndex]}
          questionNumber={currentQuestionIndex + 1}
          totalQuestions={currentQuestions.length}
          currentTokens={totalTokens}
          onAnswer={handleAnswer}
        />
      )}
      
      {appState === "results" && (
        <QuizResults
          score={score}
          totalQuestions={currentQuestions.length}
          tokensEarned={tokensEarned}
          totalTokens={totalTokens}
          onRestart={handleRestartQuiz}
          onHome={handleBackToQuizSelection}
        />
      )}
    </div>
  );
}
