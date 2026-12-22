/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { api, setAuthToken, setOnSessionExpired } from './services/api';
import type {
  GameConfig,
  GameMode,
  LeaderboardEntry,
  QuestionItem,
  SubjectItem,
  UserProfile,
} from './types/index';
import { PublicHomepage, type HomepageFeatureKey } from './features/homepage/PublicHomepage';
import { WordRescueGame } from './features/game/WordRescueGame';
import { LiveClassroomPlayer } from './features/classroom/LiveClassroomPlayer';
import { AuthModal } from './features/auth/AuthModal';
import { TeacherDashboard, type TeacherDashboardTab } from './features/teacher/TeacherDashboard';
import type { QuestionStudioTab } from './features/question-studio/QuestionStudio';
import { StudentDashboard } from './features/student/StudentDashboard';
import { AdminDashboard } from './features/admin/AdminDashboard';

type AppView = 'home' | 'play' | 'live_player' | 'dashboard';

export default function App() {
  const [isAutostartBoot] = useState(
    () => new URLSearchParams(window.location.search).get('autostart') === '1',
  );
  const [view, setView] = useState<AppView>('home');
  const [returnView, setReturnView] = useState<'home' | 'dashboard'>('home');
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);

  const [subjects, setSubjects] = useState<SubjectItem[]>([]);
  const [games, setGames] = useState<GameConfig[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [stats, setStats] = useState({ totalQuestions: 0, totalGames: 0, totalStudents: 0 });

  const [activePlayQuestions, setActivePlayQuestions] = useState<QuestionItem[]>([]);
  const [activeGameConfig, setActiveGameConfig] = useState<GameConfig | null>(null);
  const [activeMode, setActiveMode] = useState<GameMode | undefined>(undefined);
  const [activePin, setActivePin] = useState('');

  const [authModalRole, setAuthModalRole] = useState<'teacher' | 'student' | 'super_admin' | null>(null);
  const [adminViewMode, setAdminViewMode] = useState<'admin' | 'teacher'>('admin');
  const [teacherInitialTab, setTeacherInitialTab] = useState<TeacherDashboardTab>('overview');
  const [teacherStudioTab, setTeacherStudioTab] = useState<QuestionStudioTab>('bank');
  const [loadingPlay, setLoadingPlay] = useState(false);
  const [appNotice, setAppNotice] = useState('');

  const refreshCatalog = useCallback(async () => {
    try {
      const catalog = await api.getPublicCatalog();
      setSubjects(catalog.subjects);
      setGames(catalog.games);
      setLeaderboard(catalog.leaderboard);
      setStats(catalog.stats);
    } catch (err) {
      setAppNotice(err instanceof Error ? err.message : 'Gagal memuat katalog permainan.');
    }
  }, []);

  const startQuickPlay = useCallback(
    async (mode: GameMode = 'classic', subjectId?: string, fromView: 'home' | 'dashboard' = 'home') => {
      setLoadingPlay(true);
      setAppNotice('');
      try {
        const res = await api.getQuickModeQuestions(mode, subjectId);
        if (!res.questions.length) {
          setAppNotice('Belum ada soal tersedia untuk mode atau mata pelajaran ini.');
          return;
        }
        setReturnView(fromView);
        setActiveGameConfig(null);
        setActiveMode(mode);
        setActivePlayQuestions(res.questions);
        setView('play');
      } catch (err) {
        setAppNotice(err instanceof Error ? err.message : 'Gagal memuat soal permainan.');
      } finally {
        setLoadingPlay(false);
      }
    },
    [],
  );

  const playGameById = useCallback(
    async (gameId: string, fromView: 'home' | 'dashboard' = 'home') => {
      setLoadingPlay(true);
      setAppNotice('');
      try {
        const res = await api.getGameForPlay(gameId);
        if (!res.questions.length) {
          setAppNotice('Permainan ini belum memiliki soal.');
          return;
        }
        setReturnView(fromView);
        setActiveGameConfig(res.game);
        setActiveMode(res.game.gameMode);
        setActivePlayQuestions(res.questions);
        setView('play');
      } catch (err) {
        setAppNotice(err instanceof Error ? err.message : 'Gagal membuka permainan.');
      } finally {
        setLoadingPlay(false);
      }
    },
    [],
  );

  useEffect(() => {
    void refreshCatalog();
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      void startQuickPlay('classic', undefined, 'home');
    }
  }, [refreshCatalog, startQuickPlay]);

  useEffect(() => {
    document.body.dataset.state =
      view === 'play' ? 'playing' : view === 'home' ? 'title' : view;
  }, [view]);

  const handleJoinPin = (pin: string, fromView: 'home' | 'dashboard' = 'home') => {
    setAppNotice('');
    setReturnView(fromView);
    setActivePin(pin.trim());
    setView('live_player');
  };

  const handleOpenFeature = (feature: HomepageFeatureKey) => {
    setAppNotice('');
    if (feature === 'quick_play') {
      void startQuickPlay('classic', undefined, 'home');
      return;
    }

    if (feature === 'custom_questions') {
      setTeacherInitialTab('studio');
      setTeacherStudioTab('manual');
      if (currentUser?.role === 'teacher') setView('dashboard');
      else if (currentUser?.role === 'super_admin') {
        setAdminViewMode('teacher');
        setView('dashboard');
      } else setAuthModalRole('teacher');
      return;
    }

    if (feature === 'ai_generator') {
      setTeacherInitialTab('studio');
      setTeacherStudioTab('ai');
      if (currentUser?.role === 'teacher') setView('dashboard');
      else if (currentUser?.role === 'super_admin') {
        setAdminViewMode('teacher');
        setView('dashboard');
      } else setAuthModalRole('teacher');
      return;
    }

    if (feature === 'live_class') {
      setTeacherInitialTab('live');
      if (currentUser?.role === 'teacher' || currentUser?.role === 'student') {
        setView('dashboard');
      } else if (currentUser?.role === 'super_admin') {
        setAdminViewMode('teacher');
        setView('dashboard');
      } else {
        setAuthModalRole('teacher');
      }
      return;
    }

    if (feature === 'progress') {
      setTeacherInitialTab('reports');
      if (currentUser?.role === 'teacher' || currentUser?.role === 'student') {
        setView('dashboard');
      } else if (currentUser?.role === 'super_admin') {
        setAdminViewMode('teacher');
        setView('dashboard');
      } else {
        setAuthModalRole('teacher');
      }
    }
  };

  const handleAuthSuccess = (user: UserProfile) => {
    setCurrentUser(user);
    setAdminViewMode('admin');
    setAuthModalRole(null);
    setAppNotice('');
    setView('dashboard');
  };

  const handleLogout = () => {
    setAuthToken(null);
    setCurrentUser(null);
    setAdminViewMode('admin');
    setTeacherInitialTab('overview');
    setTeacherStudioTab('bank');
    setView('home');
  };

  const handleDeleteLeaderboardEntry = async (userId: string) => {
    try {
      await api.deleteLeaderboardEntry(userId);
      setAppNotice('Skor siswa berhasil dihapus dari papan skor.');
      await refreshCatalog();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal menghapus skor siswa.';
      setAppNotice(msg);
      throw err;
    }
  };

  const handleClearLeaderboard = async () => {
    try {
      await api.clearLeaderboard();
      setAppNotice('Seluruh data papan skor berhasil dihapus.');
      await refreshCatalog();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal menghapus seluruh papan skor.';
      setAppNotice(msg);
      throw err;
    }
  };

  const currentUserRef = useRef<UserProfile | null>(null);
  currentUserRef.current = currentUser;

  useEffect(() => {
    setOnSessionExpired((message) => {
      const prevUser = currentUserRef.current;
      setCurrentUser(null);
      setView('home');
      if (prevUser) {
        setAuthModalRole(prevUser.role);
      }
      setAppNotice(message || 'Sesi tidak valid atau telah berakhir. Silakan masuk ulang.');
    });
    return () => setOnSessionExpired(null);
  }, []);

  const handleExitGame = () => {
    setView(returnView === 'dashboard' && currentUser ? 'dashboard' : 'home');
    void refreshCatalog();
  };

  return (
    <>
      {appNotice && (
        <div
          role="alert"
          className="fixed bottom-4 right-4 z-50 flex max-w-md items-center justify-between gap-4 rounded-xl border border-[#F59E0B] bg-[#FEF3C7] px-4 py-3 text-sm font-semibold text-[#78350F] shadow-lg"
        >
          <span>{appNotice}</span>
          <button
            type="button"
            onClick={() => setAppNotice('')}
            className="rounded-lg px-2 py-1 text-xs font-bold text-[#9A3412] hover:bg-[#FDE68A]"
          >
            Tutup
          </button>
        </div>
      )}

      {loadingPlay && (
        <div
          role="status"
          aria-live="polite"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1D33]/55 backdrop-blur-xs"
        >
          <div className="rounded-2xl border border-[#D4DCE8] bg-white px-6 py-4 text-sm font-bold text-[#172A46] shadow-xl">
            Memuat petualangan Komodo...
          </div>
        </div>
      )}

      {view === 'play' && activePlayQuestions.length > 0 && (
        <WordRescueGame
          questions={activePlayQuestions}
          gameConfig={activeGameConfig}
          initialMode={activeMode}
          initialEnvironment={activeGameConfig?.environment}
          currentUser={currentUser}
          onExit={handleExitGame}
        />
      )}

      {view === 'live_player' && activePin && (
        <LiveClassroomPlayer
          pin={activePin}
          currentUser={currentUser}
          onExit={handleExitGame}
        />
      )}

      {view === 'dashboard' &&
        (currentUser?.role === 'teacher' ||
          (currentUser?.role === 'super_admin' && adminViewMode === 'teacher')) && (
          <TeacherDashboard
            user={currentUser}
            subjects={subjects}
            initialTab={teacherInitialTab}
            initialStudioTab={teacherStudioTab}
            onOpenAdminPanel={
              currentUser.role === 'super_admin' ? () => setAdminViewMode('admin') : undefined
            }
            onPreviewGame={(gameId) => void playGameById(gameId, 'dashboard')}
            onLogout={handleLogout}
            onBackHome={() => setView('home')}
          />
        )}

      {view === 'dashboard' && currentUser?.role === 'student' && (
        <StudentDashboard
          user={currentUser}
          leaderboard={leaderboard}
          onPlayGame={(gameId) => void playGameById(gameId, 'dashboard')}
          onJoinPin={(pin) => handleJoinPin(pin, 'dashboard')}
          onLogout={handleLogout}
          onBackHome={() => setView('home')}
        />
      )}

      {view === 'dashboard' && currentUser?.role === 'super_admin' && adminViewMode === 'admin' && (
        <AdminDashboard
          user={currentUser}
          leaderboard={leaderboard}
          onOpenTeacherDashboard={() => setAdminViewMode('teacher')}
          onDeleteLeaderboardEntry={handleDeleteLeaderboardEntry}
          onClearLeaderboard={handleClearLeaderboard}
          onLogout={handleLogout}
          onBackHome={() => setView('home')}
        />
      )}

      {(view === 'home' || (view === 'dashboard' && !currentUser)) && !(isAutostartBoot && loadingPlay) && (
        <PublicHomepage
          subjects={subjects}
          games={games}
          leaderboard={leaderboard}
          stats={stats}
          currentUser={currentUser}
          onStartQuickPlay={(mode, subjectId) => void startQuickPlay(mode, subjectId, 'home')}
          onPlayGameById={(gameId) => void playGameById(gameId, 'home')}
          onOpenFeature={handleOpenFeature}
          onDeleteLeaderboardEntry={async (userId) => {
            await handleDeleteLeaderboardEntry(userId).catch(() => undefined);
          }}
          onClearLeaderboard={async () => {
            await handleClearLeaderboard().catch(() => undefined);
          }}
          onOpenAuth={(roleTab) => {
            setTeacherInitialTab('overview');
            setTeacherStudioTab('bank');
            setAuthModalRole(roleTab);
          }}
          onGoDashboard={() => {
            if (currentUser) setView('dashboard');
            else setAuthModalRole('student');
          }}
        />
      )}

      {authModalRole && (
        <AuthModal
          initialRoleTab={authModalRole}
          onClose={() => setAuthModalRole(null)}
          onSuccess={handleAuthSuccess}
        />
      )}
    </>
  );
}
