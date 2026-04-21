import { Prompt, UserProfile, Category } from "../data/types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api";
const TOKEN_KEY = "promptly_token";

type HttpMethod = "GET" | "POST" | "PATCH";

interface ApiErrorShape {
  detail?: string;
}

interface AuthApiResponse {
  access_token: string;
  token_type: string;
  user: UserProfile;
}

const getStoredToken = () => localStorage.getItem(TOKEN_KEY);

export const tokenStorage = {
  get: getStoredToken,
  set: (token: string) => localStorage.setItem(TOKEN_KEY, token),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

async function apiRequest<T>(path: string, method: HttpMethod, body?: unknown): Promise<T> {
  const token = getStoredToken();
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });

  if (!response.ok) {
    const errorPayload = (await response.json().catch(() => ({}))) as ApiErrorShape;
    throw new Error(errorPayload.detail || "Request failed");
  }

  if (response.status === 204) {
    return {} as T;
  }
  return response.json() as Promise<T>;
}

export const api = {
  register: (payload: { name: string; email: string; password: string }) =>
    apiRequest<AuthApiResponse>("/auth/register", "POST", payload),
  login: (payload: { email: string; password: string }) =>
    apiRequest<AuthApiResponse>("/auth/login", "POST", payload),
  me: () => apiRequest<UserProfile>("/auth/me", "GET"),
  updateMe: (payload: { name: string; email: string }) => apiRequest<UserProfile>("/auth/me", "PATCH", payload),
  listPrompts: (query: Record<string, string | boolean | undefined> = {}) => {
    const params = new URLSearchParams();
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== "") params.append(key, String(value));
    });
    const suffix = params.toString() ? `?${params.toString()}` : "";
    return apiRequest<Prompt[]>(`/prompts${suffix}`, "GET");
  },
  getPromptById: (id: string) => apiRequest<Prompt>(`/prompts/${id}`, "GET"),
  createPrompt: (payload: {
    title: string;
    description: string;
    content: string;
    category: string;
    tags: string[];
    visibility: "public" | "private";
  }) => apiRequest<Prompt>("/prompts", "POST", payload),
  toggleFavorite: (id: string) => apiRequest<{ id: string; isFavorite: boolean }>(`/prompts/${id}/favorite`, "PATCH"),
  categories: () => apiRequest<Category[]>("/categories", "GET"),
};
