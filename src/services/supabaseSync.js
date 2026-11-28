import { isSupabaseConfigured, supabase } from '../lib/supabase.js';

/**
 * Safely returns the current authenticated user id if Supabase is configured
 * and a session exists; otherwise returns null so callers fall back to localStorage.
 */
export async function getAuthenticatedUserId() {
  if (!isSupabaseConfigured || !supabase) return null;
  try {
    const { data, error } = await supabase.auth.getSession();
    if (error) return null;
    return data?.session?.user?.id || null;
  } catch {
    return null;
  }
}

/**
 * Public read: fetches challenges catalog using exact schema columns.
 * Falls back safely to [] when Supabase is unconfigured, offline, or restricted.
 */
export async function fetchPublicChallenges() {
  if (!isSupabaseConfigured || !supabase) {
    return { data: [], synced: false };
  }
  try {
    const { data, error } = await supabase
      .from('challenges')
      .select('id, title, description, category, points, difficulty, created_at')
      .order('created_at', { ascending: true });

    if (error || !Array.isArray(data)) {
      return { data: [], synced: false };
    }
    return { data, synced: true };
  } catch {
    return { data: [], synced: false };
  }
}

/**
 * Public read: fetches badges catalog using exact schema columns.
 * Falls back safely to [] when Supabase is unconfigured, offline, or restricted.
 */
export async function fetchPublicBadges() {
  if (!isSupabaseConfigured || !supabase) {
    return { data: [], synced: false };
  }
  try {
    const { data, error } = await supabase
      .from('badges')
      .select('id, name, description, icon, created_at')
      .order('created_at', { ascending: true });

    if (error || !Array.isArray(data)) {
      return { data: [], synced: false };
    }
    return { data, synced: true };
  } catch {
    return { data: [], synced: false };
  }
}

/**
 * Authenticated read: loads user-specific records only when a real auth session exists.
 */
export async function fetchAuthenticatedUserData() {
  const userId = await getAuthenticatedUserId();
  if (!userId || !supabase) {
    return { authenticated: false, userId: null };
  }

  try {
    const [profileRes, progressRes, userChallengesRes, userBadgesRes, activitiesRes] =
      await Promise.all([
        supabase
          .from('profiles')
          .select('id, username, age_group, created_at')
          .eq('id', userId)
          .maybeSingle(),
        supabase
          .from('user_progress')
          .select('id, user_id, total_points, current_streak, longest_streak, level, updated_at')
          .eq('user_id', userId)
          .maybeSingle(),
        supabase
          .from('user_challenges')
          .select('id, user_id, challenge_id, completed, completed_at, started_at')
          .eq('user_id', userId),
        supabase
          .from('user_badges')
          .select('id, user_id, badge_id, earned_at')
          .eq('user_id', userId),
        supabase
          .from('activities')
          .select('id, user_id, activity_type, description, carbon_value, created_at')
          .eq('user_id', userId)
          .order('created_at', { ascending: false })
          .limit(20),
      ]);

    return {
      authenticated: true,
      userId,
      profile: profileRes.error ? null : profileRes.data || null,
      progress: progressRes.error ? null : progressRes.data || null,
      userChallenges: userChallengesRes.error
        ? []
        : userChallengesRes.data || [],
      userBadges: userBadgesRes.error ? [] : userBadgesRes.data || [],
      activities: activitiesRes.error ? [] : activitiesRes.data || [],
    };
  } catch {
    return { authenticated: false, userId: null };
  }
}

/**
 * User-specific writes: safely no-op unless an authenticated Supabase session exists.
 * Uses only exact database columns.
 */
export async function syncProfileToSupabase({ username, ageGroup }) {
  const userId = await getAuthenticatedUserId();
  if (!userId || !supabase) return { synced: false };

  try {
    const { error } = await supabase.from('profiles').upsert(
      {
        id: userId,
        username,
        age_group: ageGroup,
      },
      { onConflict: 'id' },
    );
    return { synced: !error };
  } catch {
    return { synced: false };
  }
}

export async function syncUserProgressToSupabase({
  totalPoints,
  currentStreak,
  longestStreak,
  level,
}) {
  const userId = await getAuthenticatedUserId();
  if (!userId || !supabase) return { synced: false };

  try {
    const { data: existing } = await supabase
      .from('user_progress')
      .select('id')
      .eq('user_id', userId)
      .maybeSingle();

    const payload = {
      user_id: userId,
      total_points: totalPoints,
      current_streak: currentStreak,
      longest_streak: longestStreak,
      level,
      updated_at: new Date().toISOString(),
    };

    const { error } = existing?.id
      ? await supabase
          .from('user_progress')
          .update(payload)
          .eq('id', existing.id)
      : await supabase.from('user_progress').insert(payload);

    return { synced: !error };
  } catch {
    return { synced: false };
  }
}

export async function logActivityToSupabase({
  activityType,
  description,
  carbonValue,
}) {
  const userId = await getAuthenticatedUserId();
  if (!userId || !supabase) return { synced: false };

  try {
    const { error } = await supabase.from('activities').insert({
      user_id: userId,
      activity_type: activityType,
      description,
      carbon_value: carbonValue,
    });
    return { synced: !error };
  } catch {
    return { synced: false };
  }
}

export async function syncUserChallengeToSupabase({ challengeId, completed }) {
  const userId = await getAuthenticatedUserId();
  if (!userId || !supabase || !challengeId) return { synced: false };

  try {
    const { data: existing } = await supabase
      .from('user_challenges')
      .select('id, started_at')
      .eq('user_id', userId)
      .eq('challenge_id', challengeId)
      .maybeSingle();

    const now = new Date().toISOString();
    const payload = {
      user_id: userId,
      challenge_id: challengeId,
      completed: Boolean(completed),
      completed_at: completed ? now : null,
      started_at: existing?.started_at || now,
    };

    const { error } = existing?.id
      ? await supabase
          .from('user_challenges')
          .update(payload)
          .eq('id', existing.id)
      : await supabase.from('user_challenges').insert(payload);

    return { synced: !error };
  } catch {
    return { synced: false };
  }
}

export async function syncUserBadgeToSupabase({ badgeId }) {
  const userId = await getAuthenticatedUserId();
  if (!userId || !supabase || !badgeId) return { synced: false };

  try {
    const { data: existing } = await supabase
      .from('user_badges')
      .select('id')
      .eq('user_id', userId)
      .eq('badge_id', badgeId)
      .maybeSingle();

    if (existing?.id) return { synced: true };

    const { error } = await supabase.from('user_badges').insert({
      user_id: userId,
      badge_id: badgeId,
      earned_at: new Date().toISOString(),
    });
    return { synced: !error };
  } catch {
    return { synced: false };
  }
}
