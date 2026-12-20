export const WORK_MODALITY_VALUES = ['remote', 'hybrid', 'onsite', 'unspecified'] as const;
export type WorkModality = (typeof WORK_MODALITY_VALUES)[number];

export const WORK_MODALITY = {
  REMOTE: 'remote',
  HYBRID: 'hybrid',
  ONSITE: 'onsite',
  UNSPECIFIED: 'unspecified',
} as const satisfies Record<string, WorkModality>;

export const VERDICT_TIER_VALUES = ['STRONG_FIT', 'GOOD_FIT', 'PARTIAL_FIT', 'LOW_OVERLAP'] as const;
export type VerdictTier = (typeof VERDICT_TIER_VALUES)[number];

export const VERDICT_TIER = {
  STRONG_FIT: 'STRONG_FIT',
  GOOD_FIT: 'GOOD_FIT',
  PARTIAL_FIT: 'PARTIAL_FIT',
  LOW_OVERLAP: 'LOW_OVERLAP',
} as const satisfies Record<VerdictTier, VerdictTier>;

export const SCORE_THRESHOLDS = {
  STRONG_FIT: 85,
  GOOD_FIT: 70,
  PARTIAL_FIT: 52,
  INTERVIEW_RECOMMENDED: 68,
} as const;
