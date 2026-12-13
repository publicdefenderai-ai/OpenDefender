export const GUIDANCE_RECOVERY_STORAGE_KEY = 'open-defender:case-guidance-recovery';

export interface StoredGuidanceRecovery {
  expiresAt: number;
  pendingGuidanceData: any;
  guidanceTimedOut: boolean;
  guidanceRecoveryError: boolean;
  guidanceRecoveryOffline: boolean;
  reviewingTimedOutAnswers: boolean;
}

export function readStoredGuidanceRecovery(): StoredGuidanceRecovery | null {
  if (typeof window === 'undefined') return null;

  try {
    const stored = window.sessionStorage.getItem(GUIDANCE_RECOVERY_STORAGE_KEY);
    if (!stored) return null;

    const parsed = JSON.parse(stored) as Partial<StoredGuidanceRecovery>;
    if (!Number.isFinite(parsed.expiresAt) || parsed.expiresAt! <= Date.now() || parsed.expiresAt! > Date.now() + RECOVERY_TTL_MS) {
      clearStoredGuidanceRecovery();
      return null;
    }
    if (
      !parsed.pendingGuidanceData ||
      typeof parsed.pendingGuidanceData !== 'object' ||
      (!parsed.guidanceTimedOut && !parsed.reviewingTimedOutAnswers)
    ) {
      clearStoredGuidanceRecovery();
      return null;
    }

    return {
      expiresAt: parsed.expiresAt!,
      pendingGuidanceData: parsed.pendingGuidanceData as Record<string, unknown>,
      guidanceTimedOut: parsed.guidanceTimedOut === true,
      guidanceRecoveryError: parsed.guidanceRecoveryError === true,
      guidanceRecoveryOffline: parsed.guidanceRecoveryOffline === true,
      reviewingTimedOutAnswers: parsed.reviewingTimedOutAnswers === true,
    };
  } catch {
    clearStoredGuidanceRecovery();
    return null;
  }
}

export function clearStoredGuidanceRecovery() {
  try {
    window.sessionStorage.removeItem(GUIDANCE_RECOVERY_STORAGE_KEY);
  } catch {
    // Session storage may be unavailable in privacy-restricted browsers.
  }
}

export const RECOVERY_TTL_MS = 6 * 60 * 60 * 1000;
let timer: number | undefined;

// This deadline belongs to the tab, even after navigation away from the form.
// Suspended tabs may not fire timers until the browser resumes execution.
export function scheduleRecoveryExpiry() {
  window.clearTimeout(timer);
  const record = readStoredGuidanceRecovery();
  if (record) {
    timer = window.setTimeout(scheduleRecoveryExpiry, Math.max(0, record.expiresAt - Date.now()));
  }
}

export function watchRecoveryExpiry() {
  scheduleRecoveryExpiry();
  window.addEventListener('pageshow', scheduleRecoveryExpiry);
  document.addEventListener('visibilitychange', scheduleRecoveryExpiry);
  return () => {
    window.clearTimeout(timer);
    window.removeEventListener('pageshow', scheduleRecoveryExpiry);
    document.removeEventListener('visibilitychange', scheduleRecoveryExpiry);
  };
}
