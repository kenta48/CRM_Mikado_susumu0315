export const ACTIVITY_TYPES = {
  VISIT: 'visit' as const,
  CALL: 'call' as const,
  EMAIL: 'email' as const,
  MEETING: 'meeting' as const,
  OTHER: 'other' as const,
};

export const ACTIVITY_TYPE_LABELS = {
  visit: '訪問',
  call: '電話',
  email: 'メール',
  meeting: 'オンライン会議',
  other: 'その他',
};

export const COMPANY_STATUSES = {
  ACTIVE: 'active' as const,
  INACTIVE: 'inactive' as const,
  PROSPECT: 'prospect' as const,
  LOST: 'lost' as const,
};

export const COMPANY_STATUS_LABELS = {
  active: '取引中',
  inactive: '休止中',
  prospect: '見込み',
  lost: '失注',
};
