import { useEffect, useState } from 'react';
import WelcomeScreen from './screens/WelcomeScreen';
import PersonalizationScreen from './screens/PersonalizationScreen';
import DashboardScreen from './screens/DashboardScreen';
import { AGE_GROUPS, getAgeGroupConfig } from './data/ageExperiences';
import {
  computeYoungExplorersLevel,
  loadPersistedState,
  savePersistedState,
} from './utils/storage';
import {
  fetchAuthenticatedUserData,
  fetchPublicBadges,
  fetchPublicChallenges,
  logActivityToSupabase,
  syncProfileToSupabase,
  syncUserBadgeToSupabase,
  syncUserChallengeToSupabase,
  syncUserProgressToSupabase,
} from './services/supabaseSync';

function getTodayKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function App() {
  const [initialState] = useState(() => loadPersistedState());

  const [screen, setScreen] = useState(initialState.screen);
  const [selectedAgeGroup, setSelectedAgeGroup] = useState(
    initialState.selectedAgeGroup,
  );
  const [selectedLifestyle, setSelectedLifestyle] = useState(
    initialState.selectedLifestyle,
  );
  const [userName, setUserName] = useState(initialState.userName);
  const [questionAnswers, setQuestionAnswers] = useState(
    initialState.questionAnswers,
  );
  const [missionsByGroup, setMissionsByGroup] = useState(
    initialState.missionsByGroup,
  );
  const [youngExplorersProgress, setYoungExplorersProgress] = useState(
    initialState.youngExplorersProgress,
  );
  const [quizProgress, setQuizProgress] = useState(initialState.quizProgress);
  const [earnedBadges, setEarnedBadges] = useState(initialState.earnedBadges);
  const [streakProgress, setStreakProgress] = useState(
    initialState.streakProgress,
  );
  const [notificationsRead, setNotificationsRead] = useState(
    initialState.notificationsRead,
  );
  const [activeTab, setActiveTab] = useState(initialState.activeTab);
  const [challengeRides, setChallengeRides] = useState(
    initialState.challengeRides,
  );

  // Public catalog data from Supabase (safe empty fallback when unconfigured)
  const [publicChallenges, setPublicChallenges] = useState([]);
  const [publicBadges, setPublicBadges] = useState([]);

  useEffect(() => {
    savePersistedState({
      screen,
      selectedAgeGroup,
      selectedLifestyle,
      userName,
      questionAnswers,
      missionsByGroup,
      youngExplorersProgress,
      quizProgress,
      earnedBadges,
      streakProgress,
      notificationsRead,
      activeTab,
      challengeRides,
    });
  }, [
    screen,
    selectedAgeGroup,
    selectedLifestyle,
    userName,
    questionAnswers,
    missionsByGroup,
    youngExplorersProgress,
    quizProgress,
    earnedBadges,
    streakProgress,
    notificationsRead,
    activeTab,
    challengeRides,
  ]);

  // Safe non-blocking Supabase initialization: public reads + authenticated hydrate only if session exists
  useEffect(() => {
    let cancelled = false;

    async function initSupabase() {
      const [challengesRes, badgesRes, userData] = await Promise.all([
        fetchPublicChallenges(),
        fetchPublicBadges(),
        fetchAuthenticatedUserData(),
      ]);

      if (cancelled) return;

      if (challengesRes.synced && challengesRes.data.length > 0) {
        setPublicChallenges(challengesRes.data);
      }
      if (badgesRes.synced && badgesRes.data.length > 0) {
        setPublicBadges(badgesRes.data);
      }

      if (!userData.authenticated) return;

      const validAgeIds = new Set(AGE_GROUPS.map((g) => g.id));
      if (userData.profile) {
        if (
          typeof userData.profile.username === 'string' &&
          userData.profile.username.trim()
        ) {
          setUserName(userData.profile.username);
        }
        if (validAgeIds.has(userData.profile.age_group)) {
          setSelectedAgeGroup(userData.profile.age_group);
          setSelectedLifestyle(
            getAgeGroupConfig(userData.profile.age_group).defaultLifestyle,
          );
        }
      }

      if (userData.progress) {
        const remotePoints =
          typeof userData.progress.total_points === 'number'
            ? userData.progress.total_points
            : null;
        const remoteLevel =
          typeof userData.progress.level === 'number'
            ? userData.progress.level
            : null;
        const remoteStreak =
          typeof userData.progress.current_streak === 'number'
            ? userData.progress.current_streak
            : null;

        if (remotePoints !== null) {
          const levelInfo = computeYoungExplorersLevel(remotePoints);
          setYoungExplorersProgress({
            points: remotePoints,
            level: remoteLevel ?? levelInfo.level,
            levelTitle: levelInfo.levelTitle,
            pointsGoal: levelInfo.pointsGoal,
          });
        }

        if (remoteStreak !== null) {
          setStreakProgress((prev) => ({
            ...prev,
            currentDays: remoteStreak,
          }));
        }
      }

      if (Array.isArray(userData.userBadges) && userData.userBadges.length > 0) {
        const badgeIds = userData.userBadges
          .map((row) => row.badge_id)
          .filter((id) => typeof id === 'string' && id.trim());
        if (badgeIds.length > 0) {
          setEarnedBadges((prev) => Array.from(new Set([...prev, ...badgeIds])));
        }
      }
    }

    initSupabase();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSelectAgeGroup = (groupId) => {
    setSelectedAgeGroup(groupId);
    const config = getAgeGroupConfig(groupId);
    setSelectedLifestyle(config.defaultLifestyle);

    setActiveTab((prevTab) => {
      const validIds = config.navTabs.map((t) => t.id);
      if (validIds.includes(prevTab)) return prevTab;
      if (prevTab === 'footprint' && validIds.includes('energy')) return 'energy';
      if (prevTab === 'energy' && validIds.includes('footprint')) return 'footprint';
      if (prevTab === 'challenges' && validIds.includes('habits')) return 'habits';
      if (prevTab === 'habits' && validIds.includes('challenges')) return 'challenges';
      return 'today';
    });

    void syncProfileToSupabase({ username: userName, ageGroup: groupId });
  };

  const handleAnswerQuestion = (questionId, optionId) => {
    setQuestionAnswers((prev) => ({
      ...prev,
      [questionId]: optionId,
    }));
  };

  const handleToggleMission = (groupId, missionId) => {
    const currentList = missionsByGroup[groupId] || [];
    const target = currentList.find((m) => m.id === missionId);
    if (!target) return;

    const nextCompleted = !target.completed;
    const updatedList = currentList.map((m) =>
      m.id === missionId ? { ...m, completed: nextCompleted } : m,
    );

    setMissionsByGroup((prev) => ({
      ...prev,
      [groupId]: updatedList,
    }));

    let nextYePoints = youngExplorersProgress.points;
    let nextYeLevel = youngExplorersProgress.level;

    if (groupId === 'young-explorers') {
      const delta = nextCompleted ? target.points : -target.points;
      nextYePoints = Math.max(0, youngExplorersProgress.points + delta);
      const levelInfo = computeYoungExplorersLevel(nextYePoints);
      nextYeLevel = levelInfo.level;

      setYoungExplorersProgress({
        points: nextYePoints,
        level: levelInfo.level,
        levelTitle: levelInfo.levelTitle,
        pointsGoal: levelInfo.pointsGoal,
      });

      if (updatedList.every((m) => m.completed)) {
        setEarnedBadges((prev) =>
          prev.includes('mission-hero') ? prev : [...prev, 'mission-hero'],
        );
        void syncUserBadgeToSupabase({ badgeId: 'mission-hero' });
      }
    }

    let nextStreakDays = streakProgress.currentDays;
    if (nextCompleted) {
      const todayKey = getTodayKey();
      if (streakProgress.lastCompletedDate !== todayKey) {
        nextStreakDays = streakProgress.currentDays + 1;
        setStreakProgress({
          currentDays: nextStreakDays,
          lastCompletedDate: todayKey,
        });
      }

      void logActivityToSupabase({
        activityType: 'mission_completed',
        description: `${target.title} (${groupId})`,
        carbonValue: 0,
      });
    }

    void syncUserProgressToSupabase({
      totalPoints: nextYePoints,
      currentStreak: nextStreakDays,
      longestStreak: nextStreakDays,
      level: nextYeLevel,
    });
  };

  const handleAnswerQuiz = (option) => {
    if (!option) return;

    const shouldReward = Boolean(option.correct) && !quizProgress.rewarded;

    setQuizProgress((prev) => ({
      completed: true,
      selectedOptionId: option.id,
      isCorrect: Boolean(option.correct),
      score: prev.answeredCount === 0 ? (option.correct ? 1 : 0) : prev.score,
      answeredCount: prev.answeredCount === 0 ? 1 : prev.answeredCount,
      rewarded: prev.rewarded || Boolean(option.correct),
    }));

    if (shouldReward) {
      const nextPoints = youngExplorersProgress.points + 10;
      const levelInfo = computeYoungExplorersLevel(nextPoints);

      setYoungExplorersProgress({
        points: nextPoints,
        level: levelInfo.level,
        levelTitle: levelInfo.levelTitle,
        pointsGoal: levelInfo.pointsGoal,
      });

      setEarnedBadges((prev) =>
        prev.includes('quiz-whiz') ? prev : [...prev, 'quiz-whiz'],
      );

      void syncUserProgressToSupabase({
        totalPoints: nextPoints,
        currentStreak: streakProgress.currentDays,
        longestStreak: streakProgress.currentDays,
        level: levelInfo.level,
      });
      void syncUserBadgeToSupabase({ badgeId: 'quiz-whiz' });
    }
  };

  const handleIncrementChallenge = () => {
    const nextRides = challengeRides >= 3 ? 2 : challengeRides + 1;
    setChallengeRides(nextRides);

    const campusChallenge = publicChallenges.find(
      (c) =>
        c.title?.toLowerCase().includes('wheel') ||
        c.category?.toLowerCase() === 'campus' ||
        c.category?.toLowerCase() === 'travel',
    );
    if (campusChallenge?.id) {
      void syncUserChallengeToSupabase({
        challengeId: campusChallenge.id,
        completed: nextRides >= 3,
      });
    }
  };

  const handleQuickLogin = (chapterId, name) => {
    handleSelectAgeGroup(chapterId);
    const resolvedName = name || userName;
    if (name) setUserName(name);
    setScreen('dashboard');

    void syncProfileToSupabase({
      username: resolvedName,
      ageGroup: chapterId,
    });
  };

  return (
    <div className="app-viewport">
      <div className="mobile-frame">
        {screen === 'welcome' && (
          <WelcomeScreen
            selectedAgeGroup={selectedAgeGroup}
            userName={userName}
            onGetStarted={() => setScreen('personalization')}
            onQuickLogin={handleQuickLogin}
          />
        )}

        {screen === 'personalization' && (
          <PersonalizationScreen
            selectedAgeGroup={selectedAgeGroup}
            selectedLifestyle={selectedLifestyle}
            questionAnswers={questionAnswers}
            onSelectAgeGroup={handleSelectAgeGroup}
            onSelectLifestyle={setSelectedLifestyle}
            onAnswerQuestion={handleAnswerQuestion}
            onBackToWelcome={() => setScreen('welcome')}
            onComplete={() => {
              setScreen('dashboard');
              void syncProfileToSupabase({
                username: userName,
                ageGroup: selectedAgeGroup,
              });
            }}
          />
        )}

        {screen === 'dashboard' && (
          <DashboardScreen
            selectedAgeGroup={selectedAgeGroup}
            selectedLifestyle={selectedLifestyle}
            userName={userName}
            questionAnswers={questionAnswers}
            missionsByGroup={missionsByGroup}
            youngExplorersProgress={youngExplorersProgress}
            quizProgress={quizProgress}
            earnedBadges={earnedBadges}
            streakProgress={streakProgress}
            notificationsRead={notificationsRead}
            activeTab={activeTab}
            challengeRides={challengeRides}
            publicChallenges={publicChallenges}
            publicBadges={publicBadges}
            onSelectTab={setActiveTab}
            onMarkNotificationsRead={() => setNotificationsRead(true)}
            onAnswerQuiz={handleAnswerQuiz}
            onToggleMission={handleToggleMission}
            onIncrementChallenge={handleIncrementChallenge}
            onSelectAgeGroup={handleSelectAgeGroup}
            onSelectLifestyle={setSelectedLifestyle}
            onRedoPersonalization={() => setScreen('personalization')}
            onReturnWelcome={() => setScreen('welcome')}
          />
        )}
      </div>
    </div>
  );
}
