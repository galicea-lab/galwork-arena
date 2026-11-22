import { apiClient } from './client';
import { ProcessRolloutRead } from '@/types/rollouts';

interface Option {
  value: string;
  label: string;
}

export const rolloutsApi = {
  async list(processModelId: string): Promise<ProcessRolloutRead[]> {
    const response = await apiClient.get<ProcessRolloutRead[]>('/process-rollouts', {
      params: { process_model_id: processModelId },
    });
    return response.data;
  },

  /** id jednostki -> nazwa (opcje formularza "Wdrożenie obiegów"). */
  async orgUnitNames(): Promise<Record<string, string>> {
    const response = await apiClient.get<Option[]>('/process-rollouts/options/org-units', {
      params: { limit: 500 },
    });
    return Object.fromEntries(response.data.map((o) => [o.value, o.label]));
  },

  /** Numer i tytuł aktu (repozytorium regulacji); null - brak dostępu. */
  async actLabel(documentId: string): Promise<string | null> {
    try {
      const response = await apiClient.get<{ number: string | null; title: string }>(`/acts/${documentId}`);
      const { number, title } = response.data;
      return number ? `${number} - ${title}` : title;
    } catch {
      return null;
    }
  },
};
