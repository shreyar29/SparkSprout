import React from 'react';

export type Role = 'child' | 'parent' | 'teacher';
export interface RouteConfig {
  path: string;
  element: React.ReactNode;
}


export interface User {
  id: string;
  username: string;
  role: Role;
  childClass?: number; // 1-5
}

export interface GameScore {
  id: string;
  userId: string;
  gameType: 'math' | 'spelling' | 'memory' | 'alphabet';
  score: number;
  totalQuestions: number;
  stars: number;
  createdAt: string;
}

export interface Achievement {
  id: string;
  userId: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt: string;
}

export interface LeaderboardEntry {
  userId: string;
  username: string;
  totalStars: number;
  rank: number;
}
