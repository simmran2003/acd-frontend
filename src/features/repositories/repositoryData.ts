export interface Repository {
  id: string;
  name: string;
  full_name: string;
  description: string | null;
  language: string | null;
  default_branch: string;
  status: "connected" | "disconnected";
  created_at: string;
}