import { GameScore, Achievement, LeaderboardEntry } from '@/types/index';

const SCORES_KEY = 'sparksprout_scores';
const ACHIEVEMENTS_KEY = 'sparksprout_achievements';
const ACTIVITIES_KEY = 'sparksprout_activities';

export interface Activity {
  id: string;
  type: 'math' | 'spelling' | 'memory' | 'alphabet';
  title: string;
  description: string;
  data: any; // Questions or words
  createdAt: string;
}

export const localDb = {
  getActivities: (): Activity[] => {
    const data = localStorage.getItem(ACTIVITIES_KEY);
    if (data) return JSON.parse(data);
    
    const defaults: Activity[] = [
      {
        id: 'default-math',
        type: 'math',
        title: 'Basic Addition',
        description: 'Practice adding numbers from 1 to 20!',
        data: {},
        createdAt: new Date().toISOString()
      },
      {
        id: 'default-spelling',
        type: 'spelling',
        title: 'Animal Words',
        description: 'Learn to spell your favorite animals!',
        data: {},
        createdAt: new Date().toISOString()
      },
      {
        id: 'default-memory',
        type: 'memory',
        title: 'Brain Flex',
        description: 'Master your memory with icons!',
        data: {},
        createdAt: new Date().toISOString()
      }
    ];
    localStorage.setItem(ACTIVITIES_KEY, JSON.stringify(defaults));
    return defaults;
  },

  addActivity: (activity: Omit<Activity, 'id' | 'createdAt'>) => {
    const list = localDb.getActivities();
    const newItem: Activity = {
      ...activity,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString()
    };
    list.push(newItem);
    localStorage.setItem(ACTIVITIES_KEY, JSON.stringify(list));
    return newItem;
  },

  deleteActivity: (id: string) => {
    const list = localDb.getActivities();
    const newList = list.filter(a => a.id !== id);
    localStorage.setItem(ACTIVITIES_KEY, JSON.stringify(newList));
  },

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

  resetScores: (userId: string) => {
    const allScores = localDb.getScores();
    const newList = allScores.filter(s => s.userId !== userId);
    localStorage.setItem(SCORES_KEY, JSON.stringify(newList));
  },

  deleteUser: (userId: string) => {
    const usersStr = localStorage.getItem('sparksprout_users');
    if (usersStr) {
      const users = JSON.parse(usersStr);
      const newUsers = users.filter((u: any) => u.id !== userId);
      localStorage.setItem('sparksprout_users', JSON.stringify(newUsers));
    }
    localDb.resetScores(userId);
    // Remove current user from storage if it's the one being deleted
    const currentUserStr = localStorage.getItem('sparksprout_current_user');
    if (currentUserStr) {
      const currentUser = JSON.parse(currentUserStr);
      if (currentUser.id === userId) {
        localStorage.removeItem('sparksprout_current_user');
      }
    }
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
