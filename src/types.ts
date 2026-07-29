export type ThemeMode = "light" | "dark";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: UserProfile | null;
}

export interface Metric {
  id: string;
  label: string;
  value: string;
  change: number;
  changeLabel: string;
  data: number[];
}

export type ExperimentStatus = "ideation" | "testing" | "scaling" | "winner" | "archived";

export interface Experiment {
  id: string;
  title: string;
  hypothesis: string;
  status: ExperimentStatus;
  owner: string;
  impact: "high" | "medium" | "low";
  confidence: number;
  createdAt: string;
}

export interface FunnelStep {
  id: string;
  name: string;
  visitors: number;
  conversionRate: number;
  dropOff: number;
}

export interface DesignSystemToken {
  name: string;
  value: string;
  description: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
}
