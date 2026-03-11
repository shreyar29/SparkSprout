import { type RouteConfig } from './types/index';
import { Navigate } from 'react-router-dom';
import LoginPage from './pages/Auth/Login';
import SignupPage from './pages/Auth/Signup';
import ChildDashboard from './pages/Child/Dashboard';
import ParentDashboard from './pages/Parent/Dashboard';
import TeacherDashboard from './pages/Teacher/Dashboard';
import MathQuiz from './pages/Child/MathQuiz';
import SpellingGame from './pages/Child/SpellingGame';
import MemoryGame from './pages/Child/MemoryGame';
import AlphabetLearning from './pages/Child/AlphabetLearning';
import LeaderboardPage from './pages/Child/Leaderboard';
import { useAuth } from './contexts/AuthContext';

// Helper component to redirect based on role
const RoleBasedRedirect = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  
  switch (user.role) {
    case 'child':
      return <ChildDashboard />;
    case 'parent':
      return <ParentDashboard />;
    case 'teacher':
      return <TeacherDashboard />;
    default:
      return <Navigate to="/login" replace />;
  }
};

export const routes: RouteConfig[] = [
  {
    path: '/',
    element: <RoleBasedRedirect />,
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/signup',
    element: <SignupPage />,
  },
  // Child Games
  {
    path: '/games/math',
    element: <MathQuiz />,
  },
  {
    path: '/games/spelling',
    element: <SpellingGame />,
  },
  {
    path: '/games/memory',
    element: <MemoryGame />,
  },
  {
    path: '/games/alphabet',
    element: <AlphabetLearning />,
  },
  {
    path: '/leaderboard',
    element: <LeaderboardPage />,
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
];
