export interface ActivityLog {
  id: number;
  company_id: number;
  contact_id?: number;
  user_id: number;
  activity_type: ActivityType;
  subject: string;
  description?: string;
  activity_date: string;
  duration_minutes?: number;
  next_action?: string;
  next_action_date?: string;
  next_action_completed: boolean;
  is_important: boolean;
  created_at: string;
  updated_at: string;
  deleted_at?: string;
}

export type ActivityType = 'visit' | 'call' | 'email' | 'meeting' | 'other';

export interface CreateActivityDto {
  company_id: number;
  contact_id?: number;
  activity_type: ActivityType;
  subject: string;
  description?: string;
  activity_date: string;
  duration_minutes?: number;
  next_action?: string;
  next_action_date?: string;
  is_important?: boolean;
}

export interface UpdateActivityDto extends Partial<Omit<CreateActivityDto, 'company_id'>> {
  next_action_completed?: boolean;
}

export interface ActivitySearchParams {
  company_id?: number;
  user_id?: number;
  activity_type?: ActivityType;
  start_date?: string;
  end_date?: string;
  page?: number;
  limit?: number;
  sort_by?: 'activity_date' | 'created_at';
  sort_order?: 'asc' | 'desc';
}

export interface ActivityResponse extends Omit<ActivityLog, 'deleted_at'> {
  company_name?: string;
  user_name?: string;
  contact_name?: string;
}

export interface NextActionItem {
  id: number;
  company_id: number;
  company_name: string;
  next_action: string;
  next_action_date: string;
  is_overdue: boolean;
}
