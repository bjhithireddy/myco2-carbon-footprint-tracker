import {
  AGE_GROUPS,
  LIFESTYLE_OPTIONS,
  getAgeGroupConfig,
} from '../data/ageExperiences.js';

export const STORAGE_KEY = 'myco2_app_state_v1';

const VALID_SCREENS = new Set(['welcome', 'personalization', 'dashboard']);
const VALID_TABS = new Set([
  'today',
  'footprint',
  'energy',
  'challenges',
  'habits',
  'you',
]);
const DEFAULT_BADGES = ['first-leaf', 'water-saver', 'streak-starter'];

export function buildInitialMissions() {
  const map = {};
  for (const group of AGE_GROUPS) {
    map[group.id] = group.missions.map((m) => ({ ...m }));
  }
  return map;
}

export function computeYoungExplorersLevel(points) {
  const safePoints = Math.max(0, Number.isFinite(points) ? points : 0);
  if (safePoints >= 120) {
    return {
      level: 5,
      levelTitle: 'GROWING CANOPY',
      pointsGoal: 200,
    };
  }
  return {
    level: 4,
    levelTitle: 'LITTLE FOREST',
    pointsGoal: 120,
  };
}

export function getDefaultAppState() {
  const defaultGroup = 'campus';
  const defaultConfig = getAgeGroupConfig(defaultGroup);
  const initialPoints = 80;
  const levelInfo = computeYoungExplorersLevel(initialPoints);

  return {
    screen: 'welcome',
    selectedAgeGroup: defaultGroup,
    selectedLifestyle: defaultConfig.defaultLifestyle,
    userName: 'Maya',
    questionAnswers: {},
    missionsByGroup: buildInitialMissions(),
    youngExplorersProgress: {
      points: initialPoints,
      level: levelInfo.level,
      levelTitle: levelInfo.levelTitle,
      pointsGoal: levelInfo.pointsGoal,
    },
    quizProgress: {
      completed: false,
      selectedOptionId: null,
      isCorrect: false,
      score: 0,
      answeredCount: 0,
      rewarded: false,
    },
    earnedBadges: [...DEFAULT_BADGES],
    streakProgress: {
      currentDays: 5,
      lastCompletedDate: null,
    },
    notificationsRead: false,
    activeTab: 'today',
    challengeRides: 2,
  };
}

function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function normalizeMissions(savedMissions, defaults) {
  if (!isPlainObject(savedMissions)) {
    return defaults;
  }

  const normalized = {};
  for (const group of AGE_GROUPS) {
    const defaultList = defaults[group.id];
    const savedList = Array.isArray(savedMissions[group.id])
      ? savedMissions[group.id]
      : null;

    if (!savedList) {
      normalized[group.id] = defaultList;
      continue;
    }

    const completedById = new Map();
    for (const item of savedList) {
      if (
        isPlainObject(item) &&
        typeof item.id === 'string' &&
        typeof item.completed === 'boolean'
      ) {
        completedById.set(item.id, item.completed);
      }
    }

    normalized[group.id] = defaultList.map((mission) =>
      completedById.has(mission.id)
        ? { ...mission, completed: completedById.get(mission.id) }
        : mission,
    );
  }

  return normalized;
}

function normalizeQuestionAnswers(rawAnswers) {
  if (!isPlainObject(rawAnswers)) return {};
  const clean = {};
  for (const [key, val] of Object.entries(rawAnswers)) {
    if (typeof key === 'string' && typeof val === 'string') {
      clean[key] = val;
    }
  }
  return clean;
}

function normalizeBadges(rawBadges, fallback) {
  if (!Array.isArray(rawBadges)) return [...fallback];
  const unique = [];
  for (const item of rawBadges) {
    if (typeof item === 'string' && item.trim() && !unique.includes(item)) {
      unique.push(item);
    }
  }
  return unique.length > 0 ? unique : [...fallback];
}

export function loadPersistedState() {
  const defaults = getDefaultAppState();

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;

    const parsed = JSON.parse(raw);
    if (!isPlainObject(parsed)) return defaults;

    const validAgeIds = new Set(AGE_GROUPS.map((g) => g.id));
    const selectedAgeGroup = validAgeIds.has(parsed.selectedAgeGroup)
      ? parsed.selectedAgeGroup
      : defaults.selectedAgeGroup;
    const ageConfig = getAgeGroupConfig(selectedAgeGroup);

    const selectedLifestyle =
      typeof parsed.selectedLifestyle === 'string' &&
      LIFESTYLE_OPTIONS.includes(parsed.selectedLifestyle)
        ? parsed.selectedLifestyle
        : ageConfig.defaultLifestyle;

    const screen = VALID_SCREENS.has(parsed.screen)
      ? parsed.screen
      : defaults.screen;

    const userName =
      typeof parsed.userName === 'string' && parsed.userName.trim().length > 0
        ? parsed.userName
        : defaults.userName;

    const missionsByGroup = normalizeMissions(
      parsed.missionsByGroup,
      defaults.missionsByGroup,
    );

    const rawYe = isPlainObject(parsed.youngExplorersProgress)
      ? parsed.youngExplorersProgress
      : {};
    const yePoints =
      typeof rawYe.points === 'number' && Number.isFinite(rawYe.points) && rawYe.points >= 0
        ? rawYe.points
        : defaults.youngExplorersProgress.points;
    const derivedLevel = computeYoungExplorersLevel(yePoints);
    const youngExplorersProgress = {
      points: yePoints,
      level:
        typeof rawYe.level === 'number' && Number.isFinite(rawYe.level) && rawYe.level >= 1
          ? rawYe.level
          : derivedLevel.level,
      levelTitle:
        typeof rawYe.levelTitle === 'string' && rawYe.levelTitle.trim()
          ? rawYe.levelTitle
          : derivedLevel.levelTitle,
      pointsGoal:
        typeof rawYe.pointsGoal === 'number' &&
        Number.isFinite(rawYe.pointsGoal) &&
        rawYe.pointsGoal > 0
          ? rawYe.pointsGoal
          : derivedLevel.pointsGoal,
    };

    const rawQuiz = isPlainObject(parsed.quizProgress) ? parsed.quizProgress : {};
    const quizProgress = {
      completed: Boolean(rawQuiz.completed),
      selectedOptionId:
        typeof rawQuiz.selectedOptionId === 'string'
          ? rawQuiz.selectedOptionId
          : null,
      isCorrect: Boolean(rawQuiz.isCorrect),
      score:
        typeof rawQuiz.score === 'number' && Number.isFinite(rawQuiz.score) && rawQuiz.score >= 0
          ? rawQuiz.score
          : 0,
      answeredCount:
        typeof rawQuiz.answeredCount === 'number' &&
        Number.isFinite(rawQuiz.answeredCount) &&
        rawQuiz.answeredCount >= 0
          ? rawQuiz.answeredCount
          : 0,
      rewarded: Boolean(rawQuiz.rewarded),
    };

    const earnedBadges = normalizeBadges(
      parsed.earnedBadges,
      defaults.earnedBadges,
    );

    const rawStreak = isPlainObject(parsed.streakProgress)
      ? parsed.streakProgress
      : {};
    const streakProgress = {
      currentDays:
        typeof rawStreak.currentDays === 'number' &&
        Number.isFinite(rawStreak.currentDays) &&
        rawStreak.currentDays >= 0
          ? rawStreak.currentDays
          : defaults.streakProgress.currentDays,
      lastCompletedDate:
        typeof rawStreak.lastCompletedDate === 'string'
          ? rawStreak.lastCompletedDate
          : null,
    };

    const notificationsRead = Boolean(parsed.notificationsRead);

    const activeTab = VALID_TABS.has(parsed.activeTab)
      ? parsed.activeTab
      : defaults.activeTab;

    const challengeRides =
      typeof parsed.challengeRides === 'number' &&
      Number.isFinite(parsed.challengeRides)
        ? Math.min(3, Math.max(0, Math.round(parsed.challengeRides)))
        : defaults.challengeRides;

    return {
      screen,
      selectedAgeGroup,
      selectedLifestyle,
      userName,
      questionAnswers: normalizeQuestionAnswers(parsed.questionAnswers),
      missionsByGroup,
      youngExplorersProgress,
      quizProgress,
      earnedBadges,
      streakProgress,
      notificationsRead,
      activeTab,
      challengeRides,
    };
  } catch {
    return defaults;
  }
}

export function savePersistedState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-browsing errors
  }
}
