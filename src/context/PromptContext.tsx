import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Prompt } from "../data/types";
import { mockPrompts } from "../data/mockData";
import { api } from "../lib/api";
import { useAuth } from "./AuthContext";

interface PromptContextType {
  prompts: Prompt[];
  isLoading: boolean;
  collections: Prompt[];
  addPrompt: (prompt: Omit<Prompt, "id" | "createdAt" | "author" | "isFavorite">) => Promise<boolean>;
  toggleFavorite: (id: string) => Promise<void>;
  refreshPrompts: () => Promise<void>;
  getPromptsByCategory: (categoryId: string) => Prompt[];
  getPromptById: (id: string) => Prompt | undefined;
}

const PromptContext = createContext<PromptContextType | undefined>(undefined);

export const PromptProvider = ({ children }: { children: ReactNode }) => {
  const { isAuthenticated } = useAuth();
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const mergeWithDefaultPrompts = (apiPrompts: Prompt[]): Prompt[] => {
    const seenIds = new Set(apiPrompts.map((prompt) => prompt.id));
    const defaultOnly = mockPrompts.filter((prompt) => !seenIds.has(prompt.id));
    return [...apiPrompts, ...defaultOnly];
  };

  const isBackendPromptId = (id: string) => /^[a-fA-F0-9]{24}$/.test(id);

  const refreshPrompts = async () => {
    if (!isAuthenticated) {
      setPrompts(mockPrompts);
      setIsLoading(false);
      return;
    }

    try {
      const list = await api.listPrompts();
      // Always include default prompts from mock data for a richer baseline library.
      setPrompts(mergeWithDefaultPrompts(list));
    } catch {
      setPrompts(mockPrompts);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    setIsLoading(true);
    refreshPrompts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated]);

  const addPrompt = async (prompt: Omit<Prompt, "id" | "createdAt" | "author" | "isFavorite">): Promise<boolean> => {
    try {
      const created = await api.createPrompt(prompt);
      setPrompts((prev) => [created, ...prev]);
      return true;
    } catch {
      return false;
    }
  };

  const toggleFavorite = async (id: string) => {
    // For default mock prompts (non-Mongo ids), keep favorite state local.
    if (!isBackendPromptId(id)) {
      setPrompts((prev) => prev.map((p) => (p.id === id ? { ...p, isFavorite: !p.isFavorite } : p)));
      return;
    }

    try {
      const result = await api.toggleFavorite(id);
      setPrompts((prev) => prev.map((p) => (p.id === id ? { ...p, isFavorite: result.isFavorite } : p)));
    } catch {
      // Fallback to local toggle if backend favorite API fails.
      setPrompts((prev) => prev.map((p) => (p.id === id ? { ...p, isFavorite: !p.isFavorite } : p)));
    }
  };

  const getPromptsByCategory = (categoryId: string) => prompts.filter((p) => p.category === categoryId);
  const getPromptById = (id: string) => prompts.find((p) => p.id === id);
  const collections = prompts.filter((p) => p.isFavorite);

  return (
    <PromptContext.Provider value={{ prompts, isLoading, collections, addPrompt, toggleFavorite, refreshPrompts, getPromptsByCategory, getPromptById }}>
      {children}
    </PromptContext.Provider>
  );
};

export const usePrompts = () => {
  const ctx = useContext(PromptContext);
  if (!ctx) throw new Error("usePrompts must be used within PromptProvider");
  return ctx;
};
