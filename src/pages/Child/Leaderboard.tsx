import { localDb } from '@/db/local';
import { GameHeader } from '@/components/games/GameHeader';
import { Card, CardContent } from '@/components/ui/card';
import { Trophy, Star, User, Crown, Medal } from 'lucide-react';

export default function LeaderboardPage() {
  const leaderboard = localDb.getLeaderboard();

  return (
    <div className="container p-6 max-w-2xl mx-auto min-h-screen bg-[#F8FAFC] flex flex-col pb-24">
      <GameHeader title="Hall of Fame" />
      
      <div className="flex-1 space-y-12 animate-fade-in pt-8">
        <div className="flex justify-center items-end gap-2 sm:gap-6 pb-12">
          {leaderboard.length >= 2 && (
            <div className="flex flex-col items-center space-y-4 animate-slide-in">
              <div className="relative">
                <div className="absolute -top-4 -right-4 bg-white rounded-full p-2 shadow-sm ring-1 ring-slate-100">
                  <Medal className="w-6 h-6 text-slate-400" />
                </div>
                <div className="w-20 h-20 rounded-[2rem] bg-slate-100 border-2 border-slate-200 flex items-center justify-center text-4xl shadow-md ring-4 ring-white">🥈</div>
              </div>
              <p className="font-black text-slate-600 text-sm uppercase tracking-tighter truncate w-24 text-center">{leaderboard[1].username}</p>
              <div className="bg-slate-200 h-24 w-20 rounded-2xl shadow-inner flex items-end justify-center pb-3 border-t-4 border-slate-300">
                <span className="text-slate-500 font-black text-xl">{leaderboard[1].totalStars}⭐</span>
              </div>
            </div>
          )}
          
          {leaderboard.length >= 1 && (
            <div className="flex flex-col items-center space-y-4 -translate-y-6 scale-110 relative z-10">
              <div className="relative">
                <Crown className="absolute -top-12 left-1/2 -translate-x-1/2 w-10 h-10 text-yellow-400 fill-yellow-400 animate-bounce" />
                <div className="w-28 h-28 rounded-[2.5rem] bg-yellow-50 border-4 border-yellow-400 flex items-center justify-center text-5xl shadow-xl ring-8 ring-white animate-pulse">🥇</div>
              </div>
              <p className="font-black text-yellow-700 text-base uppercase tracking-tighter truncate w-28 text-center">{leaderboard[0].username}</p>
              <div className="bg-yellow-400 h-40 w-28 rounded-2xl shadow-inner flex items-end justify-center pb-4 border-t-4 border-yellow-500">
                <span className="text-white font-black text-3xl">{leaderboard[0].totalStars}⭐</span>
              </div>
            </div>
          )}
          
          {leaderboard.length >= 3 && (
            <div className="flex flex-col items-center space-y-4 animate-slide-in">
              <div className="relative">
                <div className="absolute -top-4 -left-4 bg-white rounded-full p-2 shadow-sm ring-1 ring-slate-100">
                  <Medal className="w-6 h-6 text-amber-600" />
                </div>
                <div className="w-20 h-20 rounded-[2rem] bg-amber-50 border-2 border-amber-200 flex items-center justify-center text-4xl shadow-md ring-4 ring-white">🥉</div>
              </div>
              <p className="font-black text-amber-700 text-sm uppercase tracking-tighter truncate w-24 text-center">{leaderboard[2].username}</p>
              <div className="bg-amber-600/80 h-20 w-20 rounded-2xl shadow-inner flex items-end justify-center pb-3 border-t-4 border-amber-700">
                <span className="text-white font-black text-xl">{leaderboard[2].totalStars}⭐</span>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between px-6">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Rising Stars</h3>
            <Trophy className="w-4 h-4 text-slate-200" />
          </div>
          {leaderboard.slice(3).map((entry) => (
            <Card key={entry.userId} className="rounded-[2.5rem] border-none shadow-sm bg-white overflow-hidden hover:shadow-md transition-all group cursor-pointer">
              <CardContent className="p-6 flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center font-black text-slate-400 text-lg group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                    #{entry.rank}
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-2xl bg-secondary/10 flex items-center justify-center">
                      <User className="w-5 h-5 text-secondary" />
                    </div>
                    <span className="font-black text-slate-800 tracking-tight uppercase">{entry.username}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-yellow-50 px-6 py-2 rounded-full border border-yellow-100 shadow-inner">
                  <span className="font-black text-yellow-600 text-xl leading-none">{entry.totalStars}</span>
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                </div>
              </CardContent>
            </Card>
          ))}
          {leaderboard.length === 0 && (
            <div className="text-center py-24 space-y-4 opacity-50">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto">
                <Trophy className="w-10 h-10 text-slate-300" />
              </div>
              <p className="text-sm font-black text-slate-400 uppercase tracking-widest italic">The journey begins with you!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
