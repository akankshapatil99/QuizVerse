import { motion } from "motion/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Trophy, Medal, Award, Coins } from "lucide-react";
import { Badge } from "./ui/badge";

interface LeaderboardEntry {
  rank: number;
  name: string;
  tokens: number;
  quizzesCompleted: number;
  avatar: string;
}

const mockLeaderboard: LeaderboardEntry[] = [
  { rank: 1, name: "Alex Chen", tokens: 3420, quizzesCompleted: 42, avatar: "AC" },
  { rank: 2, name: "Sarah Kumar", tokens: 3180, quizzesCompleted: 38, avatar: "SK" },
  { rank: 3, name: "Mike Rodriguez", tokens: 2950, quizzesCompleted: 35, avatar: "MR" },
  { rank: 4, name: "Emma Watson", tokens: 2730, quizzesCompleted: 32, avatar: "EW" },
  { rank: 5, name: "James Park", tokens: 2540, quizzesCompleted: 29, avatar: "JP" },
];

export function Leaderboard({ currentUserTokens }: { currentUserTokens: number }) {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-5 w-5 text-yellow-500" />;
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />;
      case 3:
        return <Medal className="h-5 w-5 text-amber-600" />;
      default:
        return <Award className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1:
        return "bg-gradient-to-r from-yellow-500 to-amber-500";
      case 2:
        return "bg-gradient-to-r from-gray-300 to-gray-400 dark:from-gray-600 dark:to-gray-700";
      case 3:
        return "bg-gradient-to-r from-amber-600 to-orange-500";
      default:
        return "bg-muted";
    }
  };

  return (
    <Card className="border-2">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Trophy className="h-5 w-5 text-amber-600 dark:text-amber-400" />
          <CardTitle>Top Learners</CardTitle>
        </div>
        <CardDescription>See how you stack up against other students</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {mockLeaderboard.map((entry, index) => (
            <motion.div
              key={entry.rank}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex items-center gap-3 p-3 rounded-lg ${
                entry.rank <= 3 ? "border-2" : "border"
              } ${entry.rank === 1 ? "border-yellow-500/50 bg-yellow-500/5" : ""} ${
                entry.rank === 2 ? "border-gray-400/50 bg-gray-400/5" : ""
              } ${entry.rank === 3 ? "border-amber-600/50 bg-amber-600/5" : ""}`}
            >
              <div className="flex items-center gap-3 flex-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getRankColor(entry.rank)}`}>
                  <span className="text-white font-bold text-sm">#{entry.rank}</span>
                </div>
                
                <Avatar className="h-10 w-10 border-2">
                  <AvatarFallback>{entry.avatar}</AvatarFallback>
                </Avatar>

                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-medium">{entry.name}</p>
                    {entry.rank <= 3 && getRankIcon(entry.rank)}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {entry.quizzesCompleted} quizzes completed
                  </p>
                </div>
              </div>

              <div className="text-right">
                <div className="flex items-center gap-1">
                  <Coins className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  <span className="font-bold text-amber-600 dark:text-amber-400">
                    {entry.tokens.toLocaleString()}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">QVT</p>
              </div>
            </motion.div>
          ))}
        </div>

        {currentUserTokens > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-4 p-3 bg-primary/5 border-2 border-primary/20 rounded-lg"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Badge variant="secondary">Your Rank</Badge>
                <p className="font-medium">Keep learning to climb the leaderboard!</p>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1">
                  <Coins className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  <span className="font-bold text-amber-600 dark:text-amber-400">
                    {currentUserTokens}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">QVT</p>
              </div>
            </div>
          </motion.div>
        )}
      </CardContent>
    </Card>
  );
}
