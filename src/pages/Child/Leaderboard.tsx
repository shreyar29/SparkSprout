import { localDb } from '@/db/local';
import { GameHeader } from '@/components/games/GameHeader';
import { Card, CardContent } from '@/components/ui/card';
import { Trophy, Star, User } from 'lucide-react';

export default function LeaderboardPage() {
  const leaderboard = localDb.getLeaderboard();

  return (
    <div className="container p-6 max-w-2xl mx-auto min-h-screen bg-secondary/10 flex flex-col">
      <GameHeader title="Top Superstars 🌟" />
      
      <div className="flex-1 space-y-6 animate-fade-in">
        <div className="flex justify-around items-end pb-12 pt-8">
          {leaderboard.length >= 2 && (
            <div className="flex flex-col items-center space-y-2 animate-slide-in">
              <div className="w-20 h-20 rounded-full bg-gray-200 border-4 border-gray-400 flex items-center justify-center text-4xl shadow-xl">🥈</div>
              <p className="font-black text-gray-700 text-lg">{leaderboard[1].username}</p>
              <div className="bg-gray-400 h-24 w-20 rounded-t-2xl shadow-inner flex items-end justify-center pb-2">
                <span className="text-white font-black text-2xl">{leaderboard[1].totalStars}⭐</span>
              </div>
            </div>
          )}
          {leaderboard.length >= 1 && (
            <div className="flex flex-col items-center space-y-2 -translate-y-4 scale-110">
              <div className="w-24 h-24 rounded-full bg-yellow-100 border-4 border-yellow-400 flex items-center justify-center text-5xl shadow-2xl animate-bounce">🥇</div>
              <p className="font-black text-yellow-700 text-xl">{leaderboard[0].username}</p>
              <div className="bg-yellow-400 h-32 w-24 rounded-t-2xl shadow-inner flex items-end justify-center pb-2">
                <span className="text-white font-black text-3xl">{leaderboard[0].totalStars}⭐</span>
              </div>
            </div>
          )}
          {leaderboard.length >= 3 && (
            <div className="flex flex-col items-center space-y-2 animate-slide-in">
              <div className="w-20 h-20 rounded-full bg-amber-100 border-4 border-amber-600 flex items-center justify-center text-4xl shadow-xl">🥉</div>
              <p className="font-black text-amber-700 text-lg">{leaderboard[2].username}</p>
              <div className="bg-amber-600 h-20 w-20 rounded-t-2xl shadow-inner flex items-end justify-center pb-2">
                <span className="text-white font-black text-2xl">{leaderboard[2].totalStars}⭐</span>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-4">
          {leaderboard.map((entry, i) => (
            <Card key={entry.userId} className={`rounded-[2rem] border-2 shadow-md transition-all hover:scale-[1.02] ${i < 3 ? 'hidden' : 'block'}`}>
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-black text-primary">
                    {entry.rank}
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center">
                      <User className="w-5 h-5 text-secondary" />
                    </div>
                    <span className="font-bold text-gray-800">{entry.username}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-yellow-500 font-black text-xl">
                  {entry.totalStars} <Star className="w-6 h-6 fill-current" />
                </div>
              </CardContent>
            </Card>
          ))}
          {leaderboard.length === 0 && (
            <div className="text-center py-20 text-gray-400 font-bold text-xl uppercase tracking-widest italic">
              No superstars yet! Be the first! 🌟
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
