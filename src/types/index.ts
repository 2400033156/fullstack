export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'mentor' | 'employer' | 'admin';
  profile_data?: Record<string, unknown>;
  resume_url?: string;
  created_at: string;
}

export interface Company {
  id: string;
  user_id: string;
  name: string;
  description: string;
  website?: string;
  created_at: string;
}

export interface Internship {
  id: string;
  company_id: string;
  title: string;
  description: string;
  skills: string[];
  stipend?: number;
  duration_weeks: number;
  start_date: string;
  end_date: string;
  application_deadline: string;
  status: 'active' | 'closed' | 'draft';
  company?: Company;
  applications?: Application[];
}

export interface Application {
  id: string;
  internship_id: string;
  student_id: string;
  resume_url?: string;
  cover_letter: string;
  status: 'applied' | 'shortlisted' | 'accepted' | 'rejected';
  applied_at: string;
  student?: User;
  internship?: Internship;
}

export interface Task {
  id: string;
  internship_id: string;
  mentor_id: string;
  student_id?: string;
  title: string;
  description: string;
  due_date: string;
  status: 'todo' | 'in_progress' | 'submitted' | 'completed';
  weight: number;
  created_at: string;
  submissions?: TaskSubmission[];
}

export interface TaskSubmission {
  id: string;
  task_id: string;
  student_id: string;
  file_url?: string;
  description: string;
  submitted_at: string;
  status: 'pending' | 'reviewed' | 'approved' | 'needs_revision';
  mentor_comments?: string;
  score?: number;
}

export interface Evaluation {
  id: string;
  internship_id: string;
  student_id: string;
  evaluator_id: string;
  rubric_scores: Record<string, number>;
  overall_score: number;
  remarks: string;
  created_at: string;
}

export interface Notification {
  id: string;
  from_user: string;
  to_user: string;
  type: 'application' | 'task' | 'evaluation' | 'message';
  content: string;
  read_flag: boolean;
  created_at: string;
}