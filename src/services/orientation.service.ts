import apiClient from './api.client';
import type {
  DomaineRequest,
  DomaineResponse,
  FiliereRequest,
  FiliereResponse,
  QuestionsResponse,
  HealthResponse,
} from '@/types/orientation.types';

export const orientationService = {
  /**
   * POST /predict-domain
   */
  predictDomain: async (data: DomaineRequest): Promise<DomaineResponse> => {
    const response = await apiClient.post<DomaineResponse>('/predict-domain', data);
    return response.data;
  },

  /**
   * GET /questions/{domaine}
   */
  getQuestions: async (domaine: string): Promise<QuestionsResponse> => {
    const response = await apiClient.get<QuestionsResponse>(
      `/questions/${encodeURIComponent(domaine)}`
    );
    return response.data;
  },

  /**
   * POST /predict-filieres
   * Timeout plus long car le LLM local peut prendre 1-2 minutes
   */
  predictFilieres: async (data: FiliereRequest): Promise<FiliereResponse> => {
    const response = await apiClient.post<FiliereResponse>('/predict-filieres', data, {
      timeout: 180000, // 3 minutes pour le RAG
    });
    return response.data;
  },

  /**
   * GET /health
   */
  checkHealth: async (): Promise<HealthResponse> => {
    const response = await apiClient.get<HealthResponse>('/health');
    return response.data;
  },
};