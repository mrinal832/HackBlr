export interface ServiceKnowledge {
  title: string;
  domain: 'healthcare' | 'pension' | 'scholarship' | 'public_service';
  scheme_name: string;
  state: string;
  language: string;
  reading_level: 'simple' | 'normal';
  eligibility_group: string;
  summary: string;
  summary_simple: string;
  benefits: string;
  required_documents: string;
  document_checklist: string[];
  application_steps: string[];
  next_steps: string;
  keywords: string[];
  source_label: string;
  impact_description: string;
  score?: number;
}

export interface UserMemory {
  user_id: string;
  preferred_language: string;
  last_topic: string;
  last_domain: string;
  state: string;
  user_tags: string[];
  recent_questions: string[];
  last_summary: string;
  updated_at: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}
