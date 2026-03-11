import { GameScore, Achievement, LeaderboardEntry } from '@/types/index';

const SCORES_KEY = 'sparksprout_scores';
const ACHIEVEMENTS_KEY = 'sparksprout_achievements';

export const localDb = {
  getScores: (userId?: string): GameScore[] => {
    const scores = localStorage.getItem(SCORES_KEY);
    const allScores: GameScore[] = scores ? JSON.parse(scores) : [];
    if (userId) {
      return allScores.filter(s => s.userId === userId);
    }
    return allScores;
  },

  saveScore: (score: Omit<GameScore, 'id' | 'createdAt'>) => {
    const allScores = localDb.getScores();
    const newScore: GameScore = {
      ...score,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString()
    };
    allScores.push(newScore);
    localStorage.setItem(SCORES_KEY, JSON.stringify(allScores));
    return newScore;
  },

  getAchievements: (userId: string): Achievement[] => {
    const achievements = localStorage.getItem(ACHIEVEMENTS_KEY);
    const allAchievements: Achievement[] = achievements ? JSON.parse(achievements) : [];
    return allAchievements.filter(a => a.userId === userId);
  },

  unlockAchievement: (userId: string, achievement: Omit<Achievement, 'id' | 'userId' | 'unlockedAt'>) => {
    const allAchievements = localStorage.getItem(ACHIEVEMENTS_KEY);
    const list: Achievement[] = allAchievements ? JSON.parse(allAchievements) : [];
    
    if (list.some(a => a.userId === userId && a.title === achievement.title)) {
      return;
    }

    const newAchievement: Achievement = {
      ...achievement,
      id: crypto.randomUUID(),
      userId,
      unlockedAt: new Date().toISOString()
    };
    list.push(newAchievement);
    localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(list));
    return newAchievement;
  },

  getLeaderboard: (): LeaderboardEntry[] => {
    const allScores = localDb.getScores();
    const userStars: Record<string, { username: string, stars: number }> = {};
    
    // Get usernames from users store
    const usersStr = localStorage.getItem('sparksprout_users');
    const users = usersStr ? JSON.parse(usersStr) : [];
    const usernameMap = Object.fromEntries(users.map((u: any) => [u.id, u.username]));

    allScores.forEach(s => {
      if (!userStars[s.userId]) {
        userStars[s.userId] = { username: usernameMap[s.userId] || 'Unknown', stars: 0 };
      }
      userStars[s.userId].stars += s.stars;
    });

    return Object.entries(userStars)
      .map(([userId, data]) => ({
        userId,
        username: data.username,
        totalStars: data.stars,
        rank: 0
      }))
      .sort((a, b) => b.totalStars - a.totalStars)
      .map((entry, index) => ({ ...entry, rank: index + 1 }));
  }
};
