import { apiRequest } from "./queryClient";

async function confirmedDeletion(response: Response) {
  const result = await response.json();
  if (result?.success !== true) throw new Error("Server deletion unconfirmed");
  return result;
}

export interface LegalResource {
  id: string;
  title: string;
  category: string;
  content: string;
  jurisdiction?: string;
  source: string;
  url?: string;
  lastUpdated: Date;
  isActive: boolean;
}

export interface CourtData {
  id: string;
  courtId: string;
  courtName: string;
  jurisdiction: string;
  address?: string;
  phone?: string;
  website?: string;
  hours?: Record<string, string>;
  services?: string[];
  lastUpdated: Date;
}

export interface LegalGuidance {
  overview: string;
  criticalAlerts: string[];
  immediateActions: Array<{
    action: string;
    urgency: 'urgent' | 'high' | 'medium' | 'low';
  }>;
  nextSteps: string[];
  deadlines: Array<{
    event: string;
    timeframe: string;
    description: string;
    priority: 'critical' | 'important' | 'normal';
    daysFromNow?: number;
  }>;
  rights: string[];
  resources: Array<{
    type: string;
    description: string;
    contact: string;
    hours?: string;
    website?: string;
  }>;
  warnings: string[];
  evidenceToGather: string[];
  courtPreparation: string[];
  avoidActions: string[];
  timeline: Array<{
    stage: string;
    description: string;
    timeframe: string;
    completed: boolean;
  }>;
  validation?: {
    confidenceScore: number;
    isValid: boolean;
    summary: string;
    checksPerformed: number;
    checksPassed: number;
    issues: Array<{
      type: string;
      severity: 'error' | 'warning' | 'info';
      message: string;
      suggestion?: string;
    }>;
  };
  chargeClassifications?: Array<{
    name: string;
    classification: string;
    code: string;
  }>;
  mockQA?: Array<{
    question: string;
    suggestedResponse: string;
    explanation: string;
    category?: 'identity' | 'charges' | 'circumstances' | 'plea' | 'procedural' | 'general';
  }>;
  collateralConsequences?: Array<{
    category: string;
    consequence: string;
    timing: string;
    actionNote: string;
  }>;
  uncertainties?: Array<{
    area: string;
    note: string;
  }>;
}

export const legalDataApi = {
  async getLegalResources(jurisdiction?: string, category?: string): Promise<{ success: boolean; resources: LegalResource[] }> {
    const params = new URLSearchParams();
    if (jurisdiction) params.append('jurisdiction', jurisdiction);
    if (category) params.append('category', category);
    
    const response = await apiRequest('GET', `/api/legal-resources?${params.toString()}`);
    return response.json();
  },

  async getCourtData(jurisdiction: string): Promise<{ success: boolean; courts: CourtData[]; localInfo?: any }> {
    const response = await apiRequest('GET', `/api/court-data/${jurisdiction}`);
    return response.json();
  },

  async searchCaseLaw(query: string, jurisdiction?: string): Promise<any> {
    const params = new URLSearchParams({ q: query });
    if (jurisdiction) params.append('jurisdiction', jurisdiction);
    
    const response = await apiRequest('GET', `/api/case-law/search?${params.toString()}`);
    return response.json();
  },

  async getStatutes(jurisdiction: string): Promise<any> {
    const response = await apiRequest('GET', `/api/statutes/${jurisdiction}`);
    return response.json();
  },

  async getSentencingGuidelines(jurisdiction: string): Promise<any> {
    const response = await apiRequest('GET', `/api/sentencing-guidelines/${jurisdiction}`);
    return response.json();
  },

  async generateLegalGuidance(caseData: any): Promise<{ success: boolean; sessionId: string; guidance: LegalGuidance }> {
    const response = await apiRequest('POST', '/api/legal-guidance', caseData);
    return response.json();
  },

  async streamLegalGuidance(
    caseData: any,
    onProgress: (charsReceived: number, progress: number) => void,
    signal?: AbortSignal
  ): Promise<{ success: boolean; sessionId: string; guidance: LegalGuidance }> {
    const response = await fetch('/api/legal-guidance/stream', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(caseData),
      signal,
    });

    if (!response.ok || !response.body) {
      if (response.status === 409 || response.status === 403) {
        const data = await response.json().catch(() => null);
        if (data?.code === 'SESSION_EXPIRED') {
          throw Object.assign(new Error('Session expired'), { code: data.code });
        }
      }
      throw new Error(`HTTP ${response.status}: Failed to start guidance stream`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let totalChars = 0;
    const estimatedTotal = 13000; // ~3500 tokens × ~3.7 chars avg

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });

      // SSE messages are separated by double newline
      const messages = buffer.split('\n\n');
      buffer = messages.pop() ?? '';

      for (const message of messages) {
        const line = message.trim();
        if (!line.startsWith('data: ')) continue;
        const jsonStr = line.slice(6).trim();
        if (!jsonStr) continue;

        let event: any;
        try { event = JSON.parse(jsonStr); } catch { continue; }

        if (event.type === 'chunk') {
          totalChars += event.characters ?? event.text?.length ?? 0;
          // Keep the generation phase visibly separate from completion. The
          // response is not ready until the complete event arrives, so a
          // progress bar that stops at 92% looks like a dead end.
          const progress = Math.min(84, Math.round((totalChars / estimatedTotal) * 100));
          onProgress(totalChars, progress);
        } else if (event.type === 'complete') {
          onProgress(totalChars, 100);
          return event as { success: boolean; sessionId: string; guidance: LegalGuidance };
        } else if (event.type === 'error') {
          if (event.code === 'SESSION_EXPIRED') {
            throw Object.assign(new Error('Session expired'), { code: event.code });
          }
          throw new Error((event.error as string) || 'Streaming guidance failed');
        }
      }
    }

    throw new Error('Guidance stream ended without a complete event');
  },

  async getLegalGuidance(sessionId: string): Promise<{ success: boolean; guidance: LegalGuidance; case: any }> {
    // Use fetch directly rather than apiRequest so we can read the JSON body on a
    // 403 response.  apiRequest calls throwIfResNotOk which consumes the body via
    // res.text() before throwing — making the SESSION_EXPIRED code unreadable.
    const response = await fetch(`/api/legal-guidance/${sessionId}`, {
      method: 'GET',
      credentials: 'include',
    });
    const data = await response.json();
    if (!response.ok) {
      if (data?.code === 'SESSION_EXPIRED') {
        const err = new Error(data.error || 'Session expired') as Error & { code: string };
        err.code = 'SESSION_EXPIRED';
        throw err;
      }
      throw new Error(`${response.status}: ${data?.error || response.statusText}`);
    }
    return data;
  },

  async deleteLegalGuidance(sessionId: string): Promise<{ success: boolean; message: string }> {
    const response = await apiRequest('DELETE', `/api/session/${encodeURIComponent(sessionId)}`);
    return confirmedDeletion(response);
  },

  async clearSession(sessionId?: string): Promise<{ success: boolean; message: string }> {
    const response = await apiRequest('POST', '/api/session/clear', sessionId ? { sessionId } : undefined);
    return confirmedDeletion(response);
  },
};
