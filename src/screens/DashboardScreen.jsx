import { useMemo, useState } from 'react';
import StatusBar from '../components/StatusBar';
import DashboardHeader from '../components/DashboardHeader';
import BottomNav from '../components/BottomNav';
import ActionSheet from '../components/ActionSheet';
import {
  CampusToday,
  EverydayLivingToday,
  WorkingToday,
  YoungExplorersToday,
} from '../components/dashboards/TodayViews';
import {
  ChallengesTab,
  FootprintTab,
  YouTab,
} from '../components/dashboards/SecondaryTabs';
import { getAgeGroupConfig } from '../data/ageExperiences';
import './DashboardScreen.css';

export default function DashboardScreen({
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
  publicChallenges = [],
  publicBadges = [],
  onSelectTab,
  onMarkNotificationsRead,
  onAnswerQuiz,
  onToggleMission,
  onIncrementChallenge,
  onSelectAgeGroup,
  onSelectLifestyle,
  onRedoPersonalization,
  onReturnWelcome,
}) {
  const config = getAgeGroupConfig(selectedAgeGroup);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [detailSheet, setDetailSheet] = useState(null);

  // Ensure active tab stays valid when switching between Everyday Living (energy/habits) and others (footprint/challenges)
  const validTabIds = config.navTabs.map((t) => t.id);
  const resolvedTab = validTabIds.includes(activeTab) ? activeTab : 'today';

  const missions = missionsByGroup[config.id] || config.missions;

  // Compute subtle age-appropriate adjustments from Step 2 check-in answers
  const checkInDelta = useMemo(() => {
    let delta = 0;
    for (const q of config.questions || []) {
      const ansId = questionAnswers[q.id];
      const opt = q.options.find((o) => o.id === ansId);
      if (opt) {
        if (typeof opt.deltaKg === 'number') delta += opt.deltaKg;
        if (typeof opt.deltaKwh === 'number') delta += opt.deltaKwh;
      }
    }
    return delta;
  }, [config, questionAnswers]);

  const headerGreeting =
    config.id === 'campus' && userName && userName !== 'Maya'
      ? `A lighter week, ${userName}.`
      : config.header.greeting;

  const headerTitleByTab = () => {
    if (resolvedTab === 'today') return headerGreeting;
    if (resolvedTab === 'footprint' || resolvedTab === 'energy') {
      return config.id === 'everyday' ? 'Household energy' : 'Your footprint';
    }
    if (resolvedTab === 'challenges' || resolvedTab === 'habits') {
      return config.id === 'everyday' ? 'Daily habits' : 'Eco missions';
    }
    return 'Your chapter';
  };

  const handleOpenNotifications = () => {
    setShowNotifications(true);
    onMarkNotificationsRead();
  };

  const renderTabContent = () => {
    if (resolvedTab === 'today') {
      if (config.id === 'young-explorers') {
        return (
          <YoungExplorersToday
            config={config}
            missions={missions}
            youngExplorersProgress={youngExplorersProgress}
            earnedBadges={earnedBadges}
            streakProgress={streakProgress}
            onToggleMission={(id) => onToggleMission(config.id, id)}
            onSeeAllMissions={() => onSelectTab('challenges')}
            onOpenQuiz={() => setShowQuiz(true)}
          />
        );
      }

      if (config.id === 'campus') {
        return (
          <CampusToday
            config={config}
            weeklyAdjustmentKg={checkInDelta}
            challengeRides={challengeRides}
            onIncrementChallenge={onIncrementChallenge}
            onOpenFootprint={() => onSelectTab('footprint')}
            onOpenDetail={setDetailSheet}
          />
        );
      }

      if (config.id === 'working') {
        return (
          <WorkingToday
            config={config}
            monthlyAdjustmentKg={checkInDelta}
            onOpenDetail={setDetailSheet}
          />
        );
      }

      return (
        <EverydayLivingToday
          config={config}
          missions={missions}
          energyAdjustmentKwh={checkInDelta}
          onToggleMission={(id) => onToggleMission(config.id, id)}
          onOpenDetail={setDetailSheet}
        />
      );
    }

    if (resolvedTab === 'footprint' || resolvedTab === 'energy') {
      return <FootprintTab config={config} />;
    }

    if (resolvedTab === 'challenges' || resolvedTab === 'habits') {
      return (
        <ChallengesTab
          config={config}
          missions={missions}
          publicChallenges={publicChallenges}
          onToggleMission={(id) => onToggleMission(config.id, id)}
          onOpenQuiz={() => setShowQuiz(true)}
        />
      );
    }

    return (
      <YouTab
        config={config}
        userName={userName}
        selectedAgeGroup={selectedAgeGroup}
        selectedLifestyle={selectedLifestyle}
        publicBadges={publicBadges}
        onSelectAgeGroup={onSelectAgeGroup}
        onSelectLifestyle={onSelectLifestyle}
        onRedoPersonalization={onRedoPersonalization}
        onReturnWelcome={onReturnWelcome}
      />
    );
  };

  const quizOptionObj =
    config.quiz?.options.find((o) => o.id === quizProgress?.selectedOptionId) ||
    null;

  return (
    <div className="dashboard-screen">
      <StatusBar />

      <DashboardHeader
        eyebrow={config.eyebrow}
        greeting={headerTitleByTab()}
        subtitle={config.header.subtitle}
        unreadCount={notificationsRead ? 0 : config.notifications.length}
        onOpenNotifications={handleOpenNotifications}
        onOpenProfile={() => onSelectTab('you')}
      />

      {renderTabContent()}

      <BottomNav
        tabs={config.navTabs}
        activeTab={resolvedTab}
        onSelectTab={onSelectTab}
        fontSize={config.navFontSize}
      />

      {showNotifications && (
        <ActionSheet
          title="Updates for you"
          onClose={() => setShowNotifications(false)}
        >
          <div className="notif-list">
            {config.notifications.map((n) => (
              <div key={n.id} className="notif-item">
                <p className="notif-item__title">{n.title}</p>
                <p className="notif-item__body">{n.body}</p>
              </div>
            ))}
          </div>
        </ActionSheet>
      )}

      {showQuiz && config.quiz && (
        <ActionSheet
          title={config.quiz.eyebrow}
          onClose={() => setShowQuiz(false)}
        >
          <p
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '20px',
              color: 'var(--ink-forest)',
              marginBottom: '6px',
            }}
          >
            {config.quiz.questionLines.join(' ')}
          </p>

          <div className="quiz-options">
            {config.quiz.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`quiz-option-btn ${
                  quizProgress?.selectedOptionId === opt.id
                    ? 'quiz-option-btn--selected'
                    : ''
                }`}
                onClick={() => onAnswerQuiz(opt)}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {quizOptionObj && (
            <div className="quiz-feedback">{quizOptionObj.feedback}</div>
          )}
        </ActionSheet>
      )}

      {detailSheet && (
        <ActionSheet
          title={detailSheet.title}
          onClose={() => setDetailSheet(null)}
        >
          <p className="sheet-copy" style={{ color: 'var(--ink-forest)' }}>
            {detailSheet.body}
          </p>
          <button
            type="button"
            className="btn-primary-pill"
            onClick={() => setDetailSheet(null)}
          >
            Got it
          </button>
        </ActionSheet>
      )}
    </div>
  );
}
