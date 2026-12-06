
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export interface HealthResponse {
  status: string;
  service: string;
}

export async function getHealth(): Promise<HealthResponse> {
  if (!API_BASE_URL) {
    throw new Error("VITE_API_BASE_URL is not configured.");
  }

  const response = await fetch(`${API_BASE_URL}/health`);

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  return response.json() as Promise<HealthResponse>;
}

export interface RepositoryResponse {
  id: string;
  name: string;
  full_name: string;
  description: string | null;
  language: string | null;
  default_branch: string;
  status: "connected" | "disconnected";
  created_at: string;
}

export interface RepositoryListResponse {
  repositories: RepositoryResponse[];
  total: number;
}

export async function getRepositories(): Promise<RepositoryListResponse> {
  if (!API_BASE_URL) {
    throw new Error("VITE_API_BASE_URL is not configured.");
  }

  const response = await fetch(`${API_BASE_URL}/repositories`);

  if (!response.ok) {
    throw new Error(`Failed to fetch repositories: ${response.status}`);
  }

  return response.json() as Promise<RepositoryListResponse>;
}


export interface OverviewResponse {
  metrics: {
    total_repositories: number;
    repositories_added_this_month: number;
    active_scans: number;
    confirmed_bugs: number;
    fixes_merged: number;
  };
  repository_health: {
    healthy: number;
    needs_attention: number;
    critical: number;
  };
  recent_findings: {
    id: string;
    title: string;
    repository: string;
    description: string;
    severity: string;
    status: string;
    detected_at: string;
  }[];
  recent_activity: {
    id: string;
    event_type: string;
    description: string;
    repository: string;
    occurred_at: string;
  }[];
}

export async function getOverview(): Promise<OverviewResponse> {
  if (!API_BASE_URL) {
    throw new Error("VITE_API_BASE_URL is not configured.");
  }

  const response = await fetch(`${API_BASE_URL}/overview`);

  if (!response.ok) {
    throw new Error(`Failed to fetch overview: ${response.status}`);
  }

  return response.json() as Promise<OverviewResponse>;
}
