export type FamiliarityLevel = 'new' | 'learning' | 'practicing' | 'mastered';

export interface PracticeCard {
  id: string;
  title: string;
  zone: string;
  durationMinutes: number;
  keywords: string[];
  errorPoints: string[];
  alternatives: string[];
  familiarity: FamiliarityLevel;
  reviewNote: string;
  isFavorite: boolean;
  isReviewed: boolean;
  createdAt: number;
  updatedAt: number;
  lastPracticedAt?: number;
  practiceCount: number;
  practiceHistory: number[];
}

export interface FilterCriteria {
  zones: string[];
  familiarity: FamiliarityLevel[];
  minDuration: number | null;
  maxDuration: number | null;
  hasErrorPoints: 'all' | 'yes' | 'no';
  isReviewed: 'all' | 'yes' | 'no';
  searchText: string;
}

export type CheckSeverity = 'warning' | 'error' | 'info';

export interface CheckResult {
  id: string;
  severity: CheckSeverity;
  message: string;
  cardId?: string;
  cardTitle?: string;
  rule: CheckRule;
}

export type CheckRule =
  | 'DURATION_TOO_LONG'
  | 'DUPLICATE_ZONE_SEGMENT'
  | 'EMPTY_ERROR_POINTS_MASTERED'
  | 'MISSING_ALTERNATIVES'
  | 'HIGH_RECENT_PRACTICE';

export interface DailyPracticeItem {
  card: PracticeCard;
  priority: number;
  reason: string;
}

export interface DailyPracticePlan {
  items: DailyPracticeItem[];
  totalDurationMinutes: number;
  needReviewCount: number;
  needPracticeCount: number;
}

export const FAMILIARITY_LABELS: Record<FamiliarityLevel, string> = {
  new: '未学习',
  learning: '学习中',
  practicing: '练习中',
  mastered: '已掌握'
};

export const FAMILIARITY_COLORS: Record<FamiliarityLevel, string> = {
  new: '#94a3b8',
  learning: '#3b82f6',
  practicing: '#f59e0b',
  mastered: '#10b981'
};

export const MAX_RECOMMENDED_DURATION = 15;
export const HIGH_PRACTICE_THRESHOLD_DAYS = 3;
export const HIGH_PRACTICE_COUNT = 5;
