import { motion } from "motion/react";
import { SubjectCard } from "./SubjectCard";
import { TokenDisplay } from "./TokenDisplay";
import { AchievementBadge } from "./AchievementBadge";
import { WalletDisplay } from "./WalletDisplay";
import { Leaderboard } from "./Leaderboard";
import { AnimatedLogo } from "./AnimatedLogo";
import { ContactUs } from "./ContactUs";
import { 
  Beaker, 
  Calculator, 
  Scale, 
  TrendingUp, 
  Sparkles, 
  Trophy, 
  Zap, 
  Target, 
  Award, 
  User, 
  LogOut,
  Clock,
  Globe,
  Code,
  Brain,
  BookOpen,
  Volume2,
  VolumeX
} from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { WalletInfo } from "../utils/web3";
import { useState } from "react";
import { soundEffects } from "../utils/soundEffects";

interface HomePageProps {
  onSubjectSelect: (subject: string) => void;
  totalTokens: number;
  userName: string;
  walletInfo: WalletInfo | null;
  onConnectWallet: () => void;
  onDisconnectWallet: () => void;
  onLogout: () => void;
}

export function HomePage({ 
  onSubjectSelect, 
  totalTokens, 
  userName,
  walletInfo,
  onConnectWallet,
  onDisconnectWallet,
  onLogout
}: HomePageProps) {
  const [soundEnabled, setSoundEnabled] = useState(soundEffects.isEnabled());

  const toggleSound = () => {
    const newState = soundEffects.toggle();
    setSoundEnabled(newState);
    if (newState) {
      soundEffects.playClick();
    }
  };

  const subjects = [
    {
      title: "Science",
      description: "Explore physics, chemistry, biology, and astronomy",
      icon: Beaker,
      gradient: "bg-gradient-to-br from-blue-500 to-cyan-500",
      id: "science"
    },
    {
      title: "Mathematics",
      description: "Master numbers, equations, and problem-solving",
      icon: Calculator,
      gradient: "bg-gradient-to-br from-purple-500 to-pink-500",
      id: "maths"
    },
    {
      title: "Law",
      description: "Learn legal principles and justice systems",
      icon: Scale,
      gradient: "bg-gradient-to-br from-green-500 to-emerald-500",
      id: "law"
    },
    {
      title: "Finance",
      description: "Understand money, markets, and investments",
      icon: TrendingUp,
      gradient: "bg-gradient-to-br from-orange-500 to-red-500",
      id: "finance"
    },
    {
      title: "History",
      description: "Journey through ancient to modern civilizations",
      icon: Clock,
      gradient: "bg-gradient-to-br from-amber-600 to-yellow-500",
      id: "history"
    },
    {
      title: "Geography",
      description: "Discover countries, capitals, and landmarks",
      icon: Globe,
      gradient: "bg-gradient-to-br from-teal-500 to-emerald-600",
      id: "geography"
    },
    {
      title: "Computer Science",
      description: "Code, algorithms, databases, and cybersecurity",
      icon: Code,
      gradient: "bg-gradient-to-br from-indigo-500 to-purple-600",
      id: "computer-science"
    },
    {
      title: "Psychology",
      description: "Understand the mind, behavior, and cognition",
      icon: Brain,
      gradient: "bg-gradient-to-br from-rose-500 to-pink-600",
      id: "psychology"
    },
    {
      title: "English",
      description: "Grammar, literature, and writing fundamentals",
      icon: BookOpen,
      gradient: "bg-gradient-to-br from-slate-600 to-gray-700",
      id: "english"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-96 h-96 bg-purple-200/30 rounded-full mix-blend-multiply filter blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div
          className="absolute top-40 right-10 w-96 h-96 bg-cyan-200/30 rounded-full mix-blend-multiply filter blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div
          className="absolute -bottom-8 left-1/2 w-96 h-96 bg-pink-200/30 rounded-full mix-blend-multiply filter blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <AnimatedLogo size="md" />
            <motion.p
              className="text-sm text-muted-foreground mt-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8, duration: 0.5 }}
            >
              Welcome, {userName}! 👋
            </motion.p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <TokenDisplay tokens={totalTokens} />
            <WalletDisplay
              walletInfo={walletInfo}
              onConnect={onConnectWallet}
              onDisconnect={onDisconnectWallet}
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={onLogout}
              className="gap-2"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleSound}
              className="gap-2"
            >
              {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              {soundEnabled ? "Sound On" : "Sound Off"}
            </Button>
          </div>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="bg-white/80 backdrop-blur-sm border border-violet-200 rounded-xl p-4 flex items-center gap-3 shadow-sm">
            <div className="w-10 h-10 bg-violet-100 rounded-lg flex items-center justify-center">
              <Trophy className="h-5 w-5 text-violet-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Rank</p>
              <p>Top Learner</p>
            </div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm border border-amber-200 rounded-xl p-4 flex items-center gap-3 shadow-sm">
            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Tokens</p>
              <p>{totalTokens} QVT</p>
            </div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm border border-green-200 rounded-xl p-4 flex items-center gap-3 shadow-sm">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Streak</p>
              <p>5 Days 🔥</p>
            </div>
          </div>
        </motion.div>

        {/* Hero Section */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <Badge variant="secondary" className="mb-4">
            <Sparkles className="h-3 w-3 mr-1" />
            Earn Crypto Tokens • 9 Subjects
          </Badge>
          <h2 className="mb-4">Choose Your Learning Path</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Master 9 different subjects from Science to Psychology, History to Computer Science. 
            Earn Quizverse Tokens (QVT) for every correct answer and build your knowledge portfolio!
          </p>
        </motion.div>

        {/* Achievement Badges */}
        {totalTokens > 0 && (
          <motion.div
            className="flex flex-wrap justify-center gap-3 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {totalTokens >= 50 && (
              <AchievementBadge 
                icon={Zap} 
                label="Fast Learner" 
                gradient="bg-gradient-to-r from-yellow-500 to-orange-500"
                delay={0.5}
              />
            )}
            {totalTokens >= 100 && (
              <AchievementBadge 
                icon={Target} 
                label="Sharpshooter" 
                gradient="bg-gradient-to-r from-blue-500 to-cyan-500"
                delay={0.6}
              />
            )}
            {totalTokens >= 200 && (
              <AchievementBadge 
                icon={Award} 
                label="Knowledge Master" 
                gradient="bg-gradient-to-r from-purple-500 to-pink-500"
                delay={0.7}
              />
            )}
          </motion.div>
        )}

        {/* Main Content */}
        <div className="max-w-7xl mx-auto">
          {/* Subject Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
            {subjects.map((subject, index) => (
              <SubjectCard
                key={subject.id}
                title={subject.title}
                description={subject.description}
                icon={subject.icon}
                gradient={subject.gradient}
                onClick={() => onSubjectSelect(subject.id)}
                delay={0.4 + index * 0.05}
              />
            ))}
          </div>

          {/* Leaderboard - Full Width */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="max-w-3xl mx-auto"
          >
            <Leaderboard currentUserTokens={totalTokens} />
          </motion.div>

          {/* Contact Us Section */}
          <div className="mt-8">
            <ContactUs />
          </div>
        </div>

        {/* Footer Info */}
        <motion.div
          className="mt-16 text-center space-y-2 border-t border-violet-100 pt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <p className="text-sm text-muted-foreground">
            🎓 Every correct answer = 10 QVT • Perfect quiz = Bonus 100 QVT
          </p>
          <p className="text-xs text-muted-foreground">
            450+ questions across 9 subjects • Unlock achievement badges as you learn!
          </p>
          <p className="text-sm font-medium bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent mt-4">
            Built with ❤️ by Team QuizzyBees
          </p>
        </motion.div>
      </div>
    </div>
  );
}